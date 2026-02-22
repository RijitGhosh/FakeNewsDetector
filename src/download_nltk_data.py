"""
Script to download all required NLTK data for the Fake News Detector
Run this once before using the application
"""
import nltk
import sys

def download_nltk_data():
    """Download all required NLTK data"""
    print("=" * 60)
    print("Downloading NLTK Data for Fake News Detector")
    print("=" * 60)
    
    required_data = [
        'punkt',
        'punkt_tab',
        'stopwords',
        'wordnet',
        'omw-1.4'  # Open Multilingual Wordnet
    ]
    
    for data_name in required_data:
        print(f"\nDownloading {data_name}...")
        try:
            nltk.download(data_name, quiet=False)
            print(f"[OK] {data_name} downloaded successfully")
        except Exception as e:
            print(f"[ERROR] Error downloading {data_name}: {e}")
            # Try alternative names
            if data_name == 'punkt_tab':
                try:
                    print("  Trying alternative: punkt...")
                    nltk.download('punkt', quiet=False)
                except:
                    pass
    
    print("\n" + "=" * 60)
    print("NLTK Data Download Complete!")
    print("=" * 60)
    print("\nYou can now run the application.")

if __name__ == "__main__":
    try:
        download_nltk_data()
    except KeyboardInterrupt:
        print("\n\nDownload cancelled by user.")
        sys.exit(1)
    except Exception as e:
        print(f"\nError: {e}")
        sys.exit(1)

