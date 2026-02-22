from preprocess import load_data, preprocess
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix
from sklearn.model_selection import cross_val_score
import pickle
import numpy as np

def train_and_evaluate():
    """Train and evaluate the fake news detection model"""
    print("=" * 60)
    print("Fake News Detector - Model Training")
    print("=" * 60)
    
    # Load data
    print("\n[1/4] Loading data...")
    df = load_data()
    
    # Preprocess
    print("\n[2/4] Preprocessing data...")
    X_train, X_test, y_train, y_test, vectorizer = preprocess(
        df, 
        use_advanced=True, 
        max_features=10000,
        ngram_range=(1, 2)
    )
    
    # Train model
    print("\n[3/4] Training model...")
    model = LogisticRegression(
        max_iter=2000,
        C=1.0,
        penalty='l2',
        solver='lbfgs',
        random_state=42,
        n_jobs=-1
    )
    
    print("Fitting model (this may take a few minutes)...")
    model.fit(X_train, y_train)
    
    # Evaluate
    print("\n[4/4] Evaluating model...")
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print("\n" + "=" * 60)
    print("MODEL PERFORMANCE METRICS")
    print("=" * 60)
    print(f"\nAccuracy: {accuracy*100:.2f}%")
    print(f"\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=['Real', 'Fake']))
    
    # Confusion Matrix
    cm = confusion_matrix(y_test, y_pred)
    print(f"\nConfusion Matrix:")
    print(f"                Predicted")
    print(f"              Real    Fake")
    print(f"Actual Real   {cm[0][0]:5d}  {cm[0][1]:5d}")
    print(f"       Fake   {cm[1][0]:5d}  {cm[1][1]:5d}")
    
    # Cross-validation
    print("\nPerforming cross-validation...")
    cv_scores = cross_val_score(model, X_train, y_train, cv=5, scoring='accuracy')
    print(f"Cross-validation scores: {cv_scores}")
    print(f"Mean CV accuracy: {cv_scores.mean()*100:.2f}% (+/- {cv_scores.std()*2*100:.2f}%)")
    
    # Save model and vectorizer
    print("\n" + "=" * 60)
    print("Saving model and vectorizer...")
    with open("model.pkl", "wb") as f:
        pickle.dump(model, f)
    with open("vectorizer.pkl", "wb") as f:
        pickle.dump(vectorizer, f)
    
    print("Model saved to model.pkl")
    print("Vectorizer saved to vectorizer.pkl")
    print("\n" + "=" * 60)
    print("Training completed successfully!")
    print("=" * 60)

if __name__ == "__main__":
    train_and_evaluate()
