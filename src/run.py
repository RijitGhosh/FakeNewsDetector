"""
Simple script to run the Career Path Finder Flask app
"""
import os
import sys

# Add the src directory to the path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app import app

if __name__ == "__main__":
    print("=" * 60)
    print("Starting Career Path Finder Web Application")
    print("=" * 60)
    print("\nServer will be available at:")
    print("  - Local:   http://127.0.0.1:5000")
    print("  - Network: http://0.0.0.0:5000")
    print("\nNote: Make sure career_path_in_all_field.csv is in the project root")
    print("Press CTRL+C to stop the server")
    print("=" * 60)
    print()
    
    try:
        app.run(debug=True, host='127.0.0.1', port=5000, use_reloader=False)
    except KeyboardInterrupt:
        print("\n\nServer stopped by user.")
    except Exception as e:
        print(f"\nError starting server: {e}")
        import traceback
        traceback.print_exc()




