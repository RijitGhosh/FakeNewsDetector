# 🕵️‍♂️ Fake News Detector - AI-Powered News Verification

A sophisticated web application that uses machine learning and natural language processing to detect fake news with high accuracy. Features a professional dark theme interface and real-time analysis capabilities.

## ✨ Key Features

- 🔍 **Real-time Detection**: Instantly analyze news articles for authenticity
- 🧠 **Advanced ML**: Powered by Logistic Regression with balanced dataset training
- 📊 **Confidence Scoring**: Get detailed confidence levels for predictions
- � **Professional Dark Theme**: Clean, modern interface with dark background
- ⚡ **Fast Processing**: Sub-second analysis using TF-IDF vectorization
- 📱 **Mobile Responsive**: Works seamlessly on all devices
- 🎯 **Balanced Dataset**: Trained on equal real and fake news samples
- 🚫 **No External APIs**: Uses only provided dataset for privacy

## 🛠️ Technology Stack

- **Backend**: Flask (Python)
- **Machine Learning**: scikit-learn, Logistic Regression
- **Text Processing**: NLTK, TF-IDF Vectorization
- **Frontend**: HTML5, CSS3, JavaScript
- **UI Framework**: Professional dark theme with clean design
- **Icons**: Font Awesome
- **Dataset**: Custom balanced news dataset

## 🚀 Quick Start

### Prerequisites

- Python 3.7+
- pip package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd FakeNewsDetector
   ```

2. **Create virtual environment** (recommended):
   ```bash
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Download NLTK data**:
   ```bash
   python src/download_nltk_data.py
   ```

5. **Train the model**:
   ```bash
   cd src
   python train_model.py
   ```
   This will:
   - Load and preprocess the balanced training data
   - Train a Logistic Regression model
   - Save model and vectorizer as `model.pkl` and `vectorizer.pkl`

6. **Run the application**:
   ```bash
   # Option 1: Direct run
   python src/app.py
   
   # Option 2: Use provided scripts
   # Windows
   start_app.bat
   
   # PowerShell
   start_app.ps1
   ```

7. **Access the application**:
   - Open your browser and navigate to: `http://127.0.0.1:5000`

## 📁 Project Structure

```
FakeNewsDetector/
├── src/
│   ├── app.py              # Flask application with API endpoints
│   ├── train_model.py       # Model training script
│   ├── preprocess.py       # Text preprocessing utilities
│   ├── download_nltk_data.py # NLTK data downloader
│   ├── templates/
│   │   └── index.html      # Main HTML template with dark theme
│   ├── static/
│   │   ├── style.css       # Professional dark theme styles
│   │   └── script.js       # JavaScript for interactivity
│   └── data/
│       ├── Fake.csv          # Fake news dataset
│       ├── RealNews.csv      # User-provided real news dataset
│       └── MoreRealNews.csv # Additional real news samples
├── model.pkl             # Trained machine learning model
├── vectorizer.pkl        # TF-IDF vectorizer
├── requirements.txt      # Python dependencies
├── start_app.bat        # Windows startup script
├── start_app.ps1       # PowerShell startup script
└── README.md           # This file
```

## 🎮 How to Use

1. **Enter News Text**: Paste or type news article text in the text area (minimum 50 characters)
2. **Click Detect**: Press "Detect Fake News" to analyze the text
3. **View Results**: See whether the article is classified as REAL or FAKE with confidence score
4. **Try Sample**: Use "Load Sample" to test with pre-loaded examples from the dataset

## 🤖 Model Details

- **Algorithm**: Logistic Regression
- **Features**: TF-IDF with n-grams (1,2)
- **Training Data**: Balanced dataset (42 fake + 42 real news articles)
- **Accuracy**: 82.35% (balanced dataset)
- **Processing Time**: < 1 second per analysis
- **Dataset**: Custom balanced news dataset with Trump articles and other real news

## 📡 API Endpoints

### POST /api/detect
Detect fake news in provided text.

**Request Body**:
```json
{
    "text": "Your news article text here..."
}
```

**Response**:
```json
{
    "success": true,
    "prediction": 0,
    "is_fake": false,
    "confidence": 0.95,
    "confidence_percentage": 95.0,
    "processing_time": "< 1",
    "model_accuracy": "82%",
    "training_samples": "84"
}
```

### GET /api/model_info
Get information about the loaded model.

**Response**:
```json
{
    "success": true,
    "model_loaded": true,
    "vectorizer_loaded": true,
    "model_type": "Logistic Regression",
    "features": "TF-IDF with n-grams",
    "accuracy": "82%",
    "training_data": "Fake.csv and RealNews.csv"
}
```

## 🧠 Data Processing Pipeline

The system uses advanced NLP techniques:

1. **Text Cleaning**: Removes URLs, emails, special characters
2. **Tokenization**: Splits text into individual words
3. **Stopword Removal**: Eliminates common words (the, a, an, etc.)
4. **Lemmatization**: Reduces words to their base form
5. **TF-IDF Vectorization**: Converts text to numerical features
6. **N-grams**: Captures word sequences for better context

## 📊 Performance Metrics

- **Accuracy**: 82.35% (balanced dataset)
- **Precision**: 73% (Fake), 100% (Real)
- **Recall**: 100% (Fake), 67% (Real)
- **F1-Score**: 84% (Fake), 80% (Real)
- **Processing Speed**: < 1 second per article
- **Cross-Validation**: 90.77% (±15.07%)

## 🎨 UI Features

- **Professional Dark Theme**: Clean dark gradient background
- **Responsive Design**: Works on all screen sizes
- **Modern Buttons**: Simple, clean button design without cartoon effects
- **Confidence Meter**: Visual representation of prediction confidence
- **Character Counter**: Real-time text length tracking
- **Input Validation**: Ensures minimum text length for analysis

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🔧 Configuration

### Customizing the Model
To retrain with different data:
1. Update the CSV files in `src/data/`
2. Run `python src/train_model.py`
3. Restart the application

### Changing the Port
Modify the port in `src/app.py`:
```python
app.run(debug=True, host='127.0.0.1', port=5001)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is for educational purposes. Please ensure compliance with data usage policies and terms of service.

## 🐛 Troubleshooting

### Model Not Loading
- Ensure you've run `train_model.py` first
- Check that `model.pkl` and `vectorizer.pkl` exist in the `src/` directory

### NLTK Data Issues
- Run `python src/download_nltk_data.py` to download required NLTK data

### Port Already in Use
- Change the port in `app.py` or close the application using that port

### Virtual Environment Issues
- Make sure you've activated the virtual environment before installing dependencies

## 🚀 Future Enhancements

- [ ] Multi-language support
- [ ] Real-time news feed integration
- [ ] Source credibility scoring
- [ ] Fact-checking with external APIs
- [ ] User authentication and history
- [ ] Advanced visualization of results
- [ ] Model explainability features
- [ ] Batch analysis capabilities

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the console output for error messages
3. Ensure all dependencies are properly installed
4. Verify the model files exist and are accessible

---

**🕵️‍♂️ Built with ❤️ to combat misinformation and promote media literacy in the digital age.**

**⚡ Powered by advanced machine learning and natural language processing.**
