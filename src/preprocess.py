import pandas as pd
import re
import os
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.tokenize import word_tokenize, sent_tokenize
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    try:
        nltk.download('punkt', quiet=True)
    except:
        pass

# Try to download punkt_tab (newer version)
try:
    nltk.data.find('tokenizers/punkt_tab')
except LookupError:
    try:
        nltk.download('punkt_tab', quiet=True)
    except:
        pass

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    try:
        nltk.download('stopwords', quiet=True)
    except:
        pass

try:
    nltk.data.find('corpora/wordnet')
except LookupError:
    try:
        nltk.download('wordnet', quiet=True)
    except:
        pass

# Initialize stemmer and lemmatizer
stemmer = PorterStemmer()
lemmatizer = WordNetLemmatizer()
stop_words = set(stopwords.words('english'))

def clean_text(text):
    """Advanced text cleaning"""
    if pd.isna(text):
        return ""
    
    # Convert to string
    text = str(text)
    
    # Remove URLs
    text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
    
    # Remove email addresses
    text = re.sub(r'\S+@\S+', '', text)
    
    # Remove special characters but keep spaces and basic punctuation
    text = re.sub(r'[^a-zA-Z0-9\s.,!?]', '', text)
    
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text)
    
    return text.strip()

def advanced_preprocess_text(text):
    """Advanced text preprocessing with stemming and lemmatization"""
    if not text:
        return ""
    
    # Clean text
    text = clean_text(text)
    
    # For very short texts, be less aggressive with preprocessing
    if len(text.split()) < 5:
        # Just lowercase and basic cleaning for short texts
        return text.lower().strip()
    
    try:
        # Try to download punkt_tab if needed
        try:
            nltk.data.find('tokenizers/punkt_tab')
        except LookupError:
            try:
                nltk.download('punkt_tab', quiet=True)
            except:
                pass
        
        # Tokenize
        tokens = word_tokenize(text.lower())
        
        # Remove stopwords and apply lemmatization
        processed_tokens = [
            lemmatizer.lemmatize(token) 
            for token in tokens 
            if token not in stop_words and len(token) > 2
        ]
        
        result = ' '.join(processed_tokens)
        
        # If preprocessing removes too much, return cleaned lowercase text
        if len(result.strip()) < 3:
            return text.lower().strip()
        
        return result
    except Exception as e:
        # Fallback to simple cleaning if tokenization fails
        print(f"Tokenization warning: {e}. Using simple text cleaning.")
        return text.lower().strip()

def load_data(fake_path="data/Fake.csv", true_path="data/RealNews.csv"):
    """Load and combine fake and real news datasets"""
    # Get the correct paths
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    fake_path = os.path.join(base_dir, "src", "data", "Fake.csv")
    true_path = os.path.join(base_dir, "src", "data", "RealNews.csv")
    more_true_path = os.path.join(base_dir, "src", "data", "MoreRealNews.csv")
    
    # Load all CSVs
    df_fake = pd.read_csv(fake_path)
    df_true = pd.read_csv(true_path)
    df_more_true = pd.read_csv(more_true_path)
    
    # Combine real news datasets
    df_true = pd.concat([df_true, df_more_true], ignore_index=True)

    # Add a label column: fake = 1, real = 0
    df_fake["label"] = 1
    df_true["label"] = 0

    # Balance the dataset - take equal number of fake and real news
    min_size = min(len(df_fake), len(df_true))
    df_fake = df_fake.sample(n=min_size, random_state=42)
    df_true = df_true.sample(n=min_size, random_state=42)

    # Combine
    df = pd.concat([df_fake, df_true], ignore_index=True)
    
    # Shuffle the data
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)
    
    print(f"Loaded {len(df)} articles: {df['label'].sum()} fake, {len(df) - df['label'].sum()} real")
    return df

def preprocess(df, use_advanced=True, max_features=10000, ngram_range=(1, 2)):
    """
    Advanced preprocessing with TF-IDF vectorization
    
    Parameters:
    - use_advanced: Whether to use advanced text preprocessing
    - max_features: Maximum number of features for TF-IDF
    - ngram_range: Range of n-grams to use (1,2) means unigrams and bigrams
    """
    # Combine text columns if multiple exist
    if 'text' in df.columns:
        X = df["text"].fillna("")
    elif 'title' in df.columns and 'text' in df.columns:
        X = (df["title"].fillna("") + " " + df["text"].fillna(""))
    else:
        # Try to find text column
        text_cols = [col for col in df.columns if col.lower() in ['text', 'article', 'content']]
        if text_cols:
            X = df[text_cols[0]].fillna("")
        else:
            raise ValueError("Could not find text column in dataset")
    
    y = df["label"]
    
    # Apply advanced preprocessing if enabled
    if use_advanced:
        print("Applying advanced text preprocessing...")
        X_processed = X.apply(advanced_preprocess_text)
    else:
        X_processed = X.apply(clean_text)
    
    # Enhanced TF-IDF Vectorizer with n-grams
    vectorizer = TfidfVectorizer(
        stop_words='english',
        max_features=max_features,
        ngram_range=ngram_range,
        min_df=2,
        max_df=0.95,
        sublinear_tf=True  # Apply sublinear TF scaling
    )
    
    print("Vectorizing text...")
    X_vect = vectorizer.fit_transform(X_processed)

    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X_vect, y, test_size=0.2, random_state=42, stratify=y
    )

    print(f"Training set: {X_train.shape[0]} samples, {X_train.shape[1]} features")
    print(f"Test set: {X_test.shape[0]} samples")
    
    return X_train, X_test, y_train, y_test, vectorizer

if __name__ == "__main__":
    df = load_data()
    X_train, X_test, y_train, y_test, vect = preprocess(df)
    print("Preprocessing completed successfully!")
