# Career Path Finder

A modern, interactive web application to discover and explore career paths across all fields.

## Features

- 🔍 **Search Functionality**: Search careers by title, skills, or description
- 🎯 **Field Filtering**: Filter careers by industry/field
- 💰 **Salary Filtering**: Filter by salary range
- 📋 **Detailed Career Information**: Click on any career card to view comprehensive details
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- ⚡ **Fast & Interactive**: Real-time filtering and search

## Setup Instructions

1. **Place your CSV file**: 
   - Make sure `career_path_in_all_field.csv` is in the project root directory (same level as `src` folder)

2. **Install dependencies** (if not already installed):
   ```bash
   pip install flask pandas
   ```

3. **Run the application**:
   ```bash
   python src/run.py
   ```
   Or:
   ```bash
   python src/app.py
   ```

4. **Access the application**:
   - Open your browser and go to: `http://127.0.0.1:5000`

## CSV File Format

The application expects a CSV file named `career_path_in_all_field.csv` in the project root. The CSV should contain career information with columns such as:

- **Job Title** / **Title** / **Position** / **Career** / **Role**
- **Field** / **Category** / **Career Field** / **Industry** / **Domain**
- **Description** / **Overview** / **Summary**
- **Salary** / **Average Salary** / **Salary Range**
- **Education** / **Education Required** / **Degree**
- **Skills** / **Skills Required** / **Required Skills**
- **Requirements** / **Job Requirements**
- **Responsibilities** / **Duties**

The application is flexible and will work with various column name variations.

## Project Structure

```
FakeNewsDetector/
├── src/
│   ├── app.py              # Flask application
│   ├── run.py              # Application runner
│   ├── templates/
│   │   └── index.html      # Main HTML template
│   └── static/
│       ├── style.css       # Stylesheet
│       └── script.js       # JavaScript for interactivity
├── career_path_in_all_field.csv  # Your career data CSV file
└── README.md               # This file
```

## Usage

1. **Search**: Type in the search box to find careers by keywords
2. **Filter by Field**: Select a specific field/industry from the dropdown
3. **Filter by Salary**: Enter minimum and/or maximum salary ranges
4. **View Details**: Click on any career card to see detailed information
5. **Reset**: Use the reset button to clear all filters

## Technologies Used

- **Backend**: Flask (Python)
- **Frontend**: HTML, CSS, JavaScript
- **Data Processing**: Pandas
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Poppins)

## Notes

- The application will work even if the CSV file is not present (with empty results)
- All filtering happens in real-time
- Career cards are clickable and show detailed modals
- The design is fully responsive and works on mobile devices
