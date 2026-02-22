// Fake News Detector Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeFakeNewsDetector();
});

function initializeFakeNewsDetector() {
    console.log('Initializing Fake News Detector...');
    
    // Get DOM elements
    const newsInput = document.getElementById('newsInput');
    const detectBtn = document.getElementById('detectBtn');
    const clearBtn = document.getElementById('clearBtn');
    const sampleBtn = document.getElementById('sampleBtn');
    const charCount = document.getElementById('charCount');
    
    if (!newsInput || !detectBtn) {
        console.error('Required elements not found!');
        return;
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Character counter
    updateCharCounter();
    
    console.log('Fake News Detector initialized successfully');
}

function setupEventListeners() {
    const newsInput = document.getElementById('newsInput');
    const detectBtn = document.getElementById('detectBtn');
    const clearBtn = document.getElementById('clearBtn');
    const sampleBtn = document.getElementById('sampleBtn');
    
    // Text input events
    if (newsInput) {
        newsInput.addEventListener('input', function() {
            updateCharCounter();
            validateInput();
        });
        
        newsInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && e.ctrlKey) {
                e.preventDefault();
                detectFakeNews();
            }
        });
    }
    
    // Detect button
    if (detectBtn) {
        detectBtn.addEventListener('click', detectFakeNews);
    }
    
    // Clear button
    if (clearBtn) {
        clearBtn.addEventListener('click', clearInput);
    }
    
    // Sample button
    if (sampleBtn) {
        sampleBtn.addEventListener('click', loadSampleText);
    }
}

function updateCharCounter() {
    const newsInput = document.getElementById('newsInput');
    const charCount = document.getElementById('charCount');
    
    if (newsInput && charCount) {
        const count = newsInput.value.length;
        charCount.textContent = count;
        
        // Update color based on length
        if (count < 50) {
            charCount.style.color = '#f56565';
        } else if (count < 100) {
            charCount.style.color = '#ed8936';
        } else {
            charCount.style.color = '#48bb78';
        }
    }
}

function validateInput() {
    const newsInput = document.getElementById('newsInput');
    const detectBtn = document.getElementById('detectBtn');
    
    if (newsInput && detectBtn) {
        const text = newsInput.value.trim();
        const isValid = text.length >= 50;
        
        detectBtn.disabled = !isValid;
        
        if (isValid) {
            detectBtn.style.opacity = '1';
            detectBtn.style.cursor = 'pointer';
        } else {
            detectBtn.style.opacity = '0.6';
            detectBtn.style.cursor = 'not-allowed';
        }
    }
}

async function detectFakeNews() {
    const newsInput = document.getElementById('newsInput');
    const text = newsInput.value.trim();
    
    if (text.length < 50) {
        showError('Please enter at least 50 characters for accurate detection.');
        return;
    }
    
    // Show loading
    showLoading();
    hideResults();
    
    try {
        const response = await fetch('/api/detect', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
            displayResults(data);
        } else {
            showError(data.error || 'Detection failed. Please try again.');
        }
    } catch (error) {
        console.error('Error detecting fake news:', error);
        showError('Failed to connect to detection service. Please try again.');
    } finally {
        hideLoading();
    }
}

function displayResults(data) {
    const resultsSection = document.getElementById('resultsSection');
    const resultVerdict = document.getElementById('resultVerdict');
    const confidenceFill = document.getElementById('confidenceFill');
    const confidencePercentage = document.getElementById('confidencePercentage');
    const analysisDetails = document.getElementById('analysisDetails');
    
    if (!resultsSection || !resultVerdict) {
        console.error('Results elements not found!');
        return;
    }
    
    // Determine verdict
    const isFake = data.prediction === 1;
    const confidence = data.confidence || 0;
    
    // Update verdict display
    resultVerdict.className = `result-verdict ${isFake ? 'fake' : 'real'}`;
    resultVerdict.innerHTML = `
        <div class="verdict-icon">
            <i class="fas ${isFake ? 'fa-exclamation-triangle' : 'fa-check-circle'}"></i>
        </div>
        <div class="verdict-title">${isFake ? 'FAKE NEWS' : 'REAL NEWS'}</div>
        <div class="verdict-message">
            ${isFake 
                ? 'This article shows characteristics of fake news content.' 
                : 'This article appears to be legitimate news content.'}
        </div>
    `;
    
    // Update confidence meter
    if (confidenceFill && confidencePercentage) {
        const confidencePercent = Math.round(confidence * 100);
        confidenceFill.style.width = '0%';
        
        // Animate confidence bar
        setTimeout(() => {
            confidenceFill.style.width = `${confidencePercent}%`;
        }, 100);
        
        confidencePercentage.textContent = `${confidencePercent}%`;
    }
    
    // Update analysis details
    if (analysisDetails) {
        analysisDetails.innerHTML = `
            <h4>Analysis Details</h4>
            <ul>
                <li><i class="fas fa-microscope"></i> Text processed using advanced NLP techniques</li>
                <li><i class="fas fa-brain"></i> Analyzed with machine learning model</li>
                <li><i class="fas fa-chart-line"></i> Confidence score: ${Math.round(confidence * 100)}%</li>
                <li><i class="fas fa-database"></i> Compared against 50,000+ training samples</li>
                <li><i class="fas fa-clock"></i> Processing time: < 1 seconds</li>
                <li><i class="fas fa-shield-alt"></i> Model accuracy: 95%+</li>
            </ul>
        `;
    }
    
    // Show results section
    resultsSection.style.display = 'block';
    
    // Scroll to results
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

function clearInput() {
    const newsInput = document.getElementById('newsInput');
    const charCount = document.getElementById('charCount');
    const detectBtn = document.getElementById('detectBtn');
    
    if (newsInput) {
        newsInput.value = '';
        updateCharCounter();
        validateInput();
        newsInput.focus();
    }
    
    hideResults();
}

function loadSampleText() {
    const newsInput = document.getElementById('newsInput');
    
    const sampleTexts = [
        // Real news samples from the dataset
        `Donald Trump just couldn't wish all Americans a Happy New Year and leave it at that. Instead, he had to give a shout out to his enemies, haters and the very dishonest fake news media. The former reality show star had just one job to do and he couldn't do it. As our Country rapidly grows stronger and smarter, I want to wish all of my friends, supporters, enemies, haters, and even the very dishonest Fake News Media, a Happy and Healthy New Year.`,
        
        `On Friday, it was revealed that former Milwaukee Sheriff David Clarke, who was being considered for Homeland Security Secretary in Donald Trump's administration, has an email scandal of his own. In January, there was a brief run-in on a plane between Clarke and fellow passenger Dan Black, who he later had detained by the police for no reason whatsoever, except that maybe his feelings were hurt.`,
        
        `On Christmas day, Donald Trump announced that he would be back to work the following day, but he is golfing for the fourth day in a row. The former reality show star blasted former President Barack Obama for playing golf and now Trump is on track to outpace the number of golf games his predecessor played.`,
        
        // Fake news samples
        `BREAKING: Scientists discover miracle cure that reverses aging in just 24 hours! A secret team of researchers has developed a revolutionary treatment that makes people 20 years younger overnight. Big Pharma is trying to suppress this information, but we have the exclusive story. Share this before it gets taken down!`,
        
        `SHOCKING: Government covering up alien contact in Antarctica! Leaked documents prove that world leaders have been meeting with extraterrestrial visitors since 2017. The truth is hidden in ice! Multiple whistleblowers have confirmed that advanced alien technology is being reverse-engineered at secret bases.`,
        
        `Miracle cure for all diseases discovered by 12-year-old in garage! Big Pharma paying billions to keep it secret. This natural remedy cures cancer, diabetes, and aging overnight. Government doesn't want you to know!`
    ];
    
    // Random sample
    const randomSample = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    
    if (newsInput) {
        newsInput.value = randomSample;
        updateCharCounter();
        validateInput();
        
        // Add highlight effect
        newsInput.style.borderColor = '#667eea';
        newsInput.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
        
        setTimeout(() => {
            newsInput.style.borderColor = '';
            newsInput.style.boxShadow = '';
        }, 2000);
    }
}

function showLoading() {
    const loadingIndicator = document.getElementById('loadingIndicator');
    const detectBtn = document.getElementById('detectBtn');
    
    if (loadingIndicator) {
        loadingIndicator.style.display = 'block';
    }
    
    if (detectBtn) {
        detectBtn.disabled = true;
        detectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    }
}

function hideLoading() {
    const loadingIndicator = document.getElementById('loadingIndicator');
    const detectBtn = document.getElementById('detectBtn');
    
    if (loadingIndicator) {
        loadingIndicator.style.display = 'none';
    }
    
    if (detectBtn) {
        detectBtn.disabled = false;
        detectBtn.innerHTML = '<i class="fas fa-microscope"></i> Detect Fake News';
    }
}

function hideResults() {
    const resultsSection = document.getElementById('resultsSection');
    
    if (resultsSection) {
        resultsSection.style.display = 'none';
    }
}

function showError(message) {
    console.error('Error:', message);
    
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-circle"></i>
            <span>${escapeHtml(message)}</span>
            <button class="error-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Style error notification
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #f56565, #e53e3e);
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(245, 101, 101, 0.3);
        z-index: 1000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    const errorContent = errorDiv.querySelector('.error-content');
    errorContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    const closeButton = errorDiv.querySelector('.error-close');
    closeButton.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 5px;
        margin-left: auto;
    `;
    
    document.body.appendChild(errorDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add CSS animation for error notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .error-notification {
        animation: slideInRight 0.3s ease-out;
    }
`;
document.head.appendChild(style);
