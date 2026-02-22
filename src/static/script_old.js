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
    const loadingIndicator = document.getElementById('loadingIndicator');
    const resultsSection = document.getElementById('resultsSection');
    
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

function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const errorMessage = document.getElementById('errorMessage');
            
            if (!username || !password) {
                showError('Please enter both username and password');
                return;
            }
            
            // Disable button and show loading
            loginBtn.disabled = true;
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Logging in...</span>';
            
            try {
                const formData = new FormData();
                formData.append('username', username);
                formData.append('password', password);
                
                const response = await fetch('/login', {
                    method: 'POST',
                    body: formData
                });
                
                const data = await response.json();
                
                if (data.success) {
                    window.location.href = data.redirect;
                } else {
                    showError(data.error || 'Login failed. Please try again.');
                    loginBtn.disabled = false;
                    loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> <span>Login</span>';
                }
            } catch (error) {
                showError('An error occurred. Please try again.');
                loginBtn.disabled = false;
                loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> <span>Login</span>';
            }
        });
    }
}

function showError(message) {
    console.error('Error:', message);
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    } else {
        // Create error message if it doesn't exist
        const errorDiv = document.createElement('div');
        errorDiv.id = 'errorMessage';
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = 'background: #ff4444; color: white; padding: 15px; margin: 20px; border-radius: 5px; display: block;';
        const container = document.querySelector('.container');
        if (container) {
            container.insertBefore(errorDiv, container.firstChild);
            setTimeout(() => {
                errorDiv.remove();
            }, 5000);
        }
    }
}

function initializeCareerPages() {
    console.log('Initializing career pages...');
    
    // Get education level from global variable if on paths page
    if (typeof educationLevel !== 'undefined') {
        currentFilters.educationLevel = educationLevel;
        console.log('Education level set to:', educationLevel);
    }
    
    // Setup event listeners first
    setupEventListeners();
    
    // Load careers
    loadCareers();
}

function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                applyFilters();
            }
        });
    }
    
    // Clear search button
    const clearSearch = document.getElementById('clearSearch');
    if (clearSearch) {
        clearSearch.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = '';
                currentFilters.search = '';
                clearSearch.style.display = 'none';
                applyFilters();
            }
        });
    }
    
    // Field filter
    const fieldFilter = document.getElementById('fieldFilter');
    if (fieldFilter) {
        fieldFilter.addEventListener('change', function() {
            currentFilters.field = this.value;
            applyFilters();
        });
    }
    
    // Apply filters button
    const applyFiltersBtn = document.getElementById('applyFilters');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }
    
    // Reset filters button
    const resetFiltersBtn = document.getElementById('resetFilters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', resetFilters);
    }
    
    // Modal close
    const closeModal = document.getElementById('closeModal');
    if (closeModal) {
        closeModal.addEventListener('click', closeCareerModal);
    }
    
    // Close modal on outside click
    const modal = document.getElementById('careerModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeCareerModal();
            }
        });
    }
    
    // Close modal on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeCareerModal();
        }
    });
}

function handleSearch(e) {
    const searchTerm = e.target.value.trim();
    currentFilters.search = searchTerm;
    
    // Show/hide clear button
    const clearBtn = document.getElementById('clearSearch');
    if (clearBtn) {
        clearBtn.style.display = searchTerm ? 'block' : 'none';
    }
    
    // Auto-apply search with debounce
    applyFilters();
}

function applyFilters() {
    const searchTerm = currentFilters.search;
    const field = document.getElementById('fieldFilter')?.value || '';
    const minSalary = document.getElementById('minSalary')?.value ? 
                      parseInt(document.getElementById('minSalary').value) : null;
    const maxSalary = document.getElementById('maxSalary')?.value ? 
                      parseInt(document.getElementById('maxSalary').value) : null;
    
    currentFilters = {
        search: searchTerm,
        field: field,
        minSalary: minSalary,
        maxSalary: maxSalary,
        educationLevel: currentFilters.educationLevel
    };
    
    // Build query parameters
    const params = new URLSearchParams();
    if (searchTerm) params.append('search', searchTerm);
    if (field) params.append('field', field);
    if (minSalary) params.append('min_salary', minSalary);
    if (maxSalary) params.append('max_salary', maxSalary);
    if (currentFilters.educationLevel) params.append('education_level', currentFilters.educationLevel);
    
    console.log('Applying filters:', currentFilters);
    console.log('API URL:', `/api/careers?${params.toString()}`);
    
    // Fetch filtered careers
    fetch(`/api/careers?${params.toString()}`)
        .then(response => {
            if (response.status === 401) {
                window.location.href = '/';
                return null;
            }
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (data && data.success) {
                console.log(`Found ${data.count} careers, displaying ${data.careers.length}`);
                filteredCareers = data.careers;
                displayCareers(filteredCareers);
                updateResultsCount(data.count);
            } else if (data) {
                console.error('API returned error:', data);
                showError(data.error || 'Failed to load careers.');
            }
        })
        .catch(error => {
            console.error('Error fetching careers:', error);
            showError('Failed to load careers. Please try again.');
        });
}

function resetFilters() {
    // Reset all inputs
    const searchInput = document.getElementById('searchInput');
    const fieldFilter = document.getElementById('fieldFilter');
    const minSalary = document.getElementById('minSalary');
    const maxSalary = document.getElementById('maxSalary');
    const clearSearch = document.getElementById('clearSearch');
    
    if (searchInput) searchInput.value = '';
    if (fieldFilter) fieldFilter.value = '';
    if (minSalary) minSalary.value = '';
    if (maxSalary) maxSalary.value = '';
    if (clearSearch) clearSearch.style.display = 'none';
    
    currentFilters = {
        search: '',
        field: '',
        minSalary: null,
        maxSalary: null,
        educationLevel: currentFilters.educationLevel
    };
    
    // Reload all careers
    loadCareers();
}

function loadCareers() {
    console.log('Loading careers...');
    showLoading();
    
    const params = new URLSearchParams();
    if (currentFilters.educationLevel) {
        params.append('education_level', currentFilters.educationLevel);
    }
    
    const url = `/api/careers?${params.toString()}`;
    console.log('Fetching from:', url);
    
    fetch(url)
        .then(response => {
            if (response.status === 401) {
                window.location.href = '/';
                return null;
            }
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            hideLoading();
            if (data && data.success) {
                allCareers = data.careers;
                filteredCareers = data.careers;
                displayCareers(filteredCareers);
                updateResultsCount(data.count);
                console.log(`Loaded ${data.count} careers`);
            } else if (data) {
                console.error('API returned error:', data);
                showError(data.error || 'Failed to load careers.');
            } else {
                showError('Failed to load careers.');
            }
        })
        .catch(error => {
            hideLoading();
            console.error('Error loading careers:', error);
            showError('Failed to connect to server. Make sure the server is running.');
        });
}

function displayCareers(careers) {
    const grid = document.getElementById('careersGrid');
    const noResults = document.getElementById('noResults');
    
    if (!grid) {
        console.error('careersGrid element not found!');
        return;
    }
    
    // Clear existing cards
    grid.innerHTML = '';
    
    if (!careers || careers.length === 0) {
        console.log('No careers to display');
        grid.style.display = 'none';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    console.log(`Displaying ${careers.length} careers`);
    grid.style.display = 'grid';
    if (noResults) noResults.style.display = 'none';
    
    // Create career cards
    careers.forEach((career, index) => {
        try {
            const card = createCareerCard(career, index);
            if (card) {
                grid.appendChild(card);
            }
        } catch (error) {
            console.error(`Error creating card for career ${index}:`, error, career);
        }
    });
}

function createCareerCard(career, index) {
    if (!career) {
        console.error('Career data is null or undefined');
        return null;
    }
    
    const card = document.createElement('div');
    card.className = 'career-card';
    card.addEventListener('click', () => openCareerModal(career, index));
    
    // Get field/category
    const field = getCareerField(career);
    const title = getCareerTitle(career);
    const description = getCareerDescription(career);
    const salary = getCareerSalary(career);
    const education = getCareerEducation(career);
    const skills = getCareerSkills(career);
    
    if (!title) {
        console.warn('No title found for career:', career);
    }
    
    card.innerHTML = `
        <div class="career-card-header">
            <div>
                <h3 class="career-title">${escapeHtml(title)}</h3>
                ${field ? `<span class="career-field">${escapeHtml(field)}</span>` : ''}
            </div>
            <div class="career-icon">
                <i class="fas fa-briefcase"></i>
            </div>
        </div>
        <p class="career-description">${escapeHtml(description)}</p>
        <div class="career-details">
            ${salary ? `<div class="career-detail-item"><i class="fas fa-dollar-sign"></i> ${escapeHtml(salary)}</div>` : ''}
            ${education ? `<div class="career-detail-item"><i class="fas fa-graduation-cap"></i> ${escapeHtml(education)}</div>` : ''}
            ${skills ? `<div class="career-detail-item"><i class="fas fa-tools"></i> Skills Required</div>` : ''}
        </div>
        <div class="career-footer">
            <button class="view-details-btn">
                View Details <i class="fas fa-arrow-right"></i>
            </button>
        </div>
    `;
    
    // Store career data in card for modal access
    card.dataset.careerIndex = index;
    card.careerData = career;
    
    // Prevent button click from triggering card click
    const viewBtn = card.querySelector('.view-details-btn');
    if (viewBtn) {
        viewBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            openCareerModal(career, index);
        });
    }
    
    return card;
}

function openCareerModal(career, index) {
    const modal = document.getElementById('careerModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    const field = getCareerField(career);
    const title = getCareerTitle(career);
    const description = getCareerDescription(career);
    const salary = getCareerSalary(career);
    const education = getCareerEducation(career);
    const skills = getCareerSkills(career);
    const requirements = getCareerRequirements(career);
    const responsibilities = getCareerResponsibilities(career);
    
    let html = `
        <h2 class="modal-career-title">${escapeHtml(title)}</h2>
        ${field ? `<span class="modal-career-field">${escapeHtml(field)}</span>` : ''}
    `;
    
    if (description) {
        html += `
            <div class="modal-section">
                <h3><i class="fas fa-info-circle"></i> Description</h3>
                <p>${escapeHtml(description)}</p>
            </div>
        `;
    }
    
    if (salary) {
        html += `
            <div class="modal-section">
                <h3><i class="fas fa-dollar-sign"></i> Salary Information</h3>
                <p>${escapeHtml(salary)}</p>
            </div>
        `;
    }
    
    if (education) {
        html += `
            <div class="modal-section">
                <h3><i class="fas fa-graduation-cap"></i> Education Requirements</h3>
                <p>${escapeHtml(education)}</p>
            </div>
        `;
    }
    
    if (skills) {
        html += `
            <div class="modal-section">
                <h3><i class="fas fa-tools"></i> Skills Required</h3>
                <ul>${formatList(skills)}</ul>
            </div>
        `;
    }
    
    if (requirements) {
        html += `
            <div class="modal-section">
                <h3><i class="fas fa-check-circle"></i> Requirements</h3>
                <ul>${formatList(requirements)}</ul>
            </div>
        `;
    }
    
    if (responsibilities) {
        html += `
            <div class="modal-section">
                <h3><i class="fas fa-tasks"></i> Key Responsibilities</h3>
                <ul>${formatList(responsibilities)}</ul>
            </div>
        `;
    }
    
    // Add all other fields as additional information
    const otherFields = getOtherFields(career);
    if (otherFields.length > 0) {
        html += `
            <div class="modal-section">
                <h3><i class="fas fa-list"></i> Additional Information</h3>
                <ul>${otherFields.map(field => `<li><strong>${escapeHtml(field.key)}:</strong> ${escapeHtml(field.value)}</li>`).join('')}</ul>
            </div>
        `;
    }
    
    modalBody.innerHTML = html;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeCareerModal() {
    const modal = document.getElementById('careerModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Helper functions to extract career information
function getCareerField(career) {
    for (const key of ['Field', 'Category', 'Career Field', 'Industry', 'Domain']) {
        if (career[key]) return career[key];
    }
    return null;
}

function getCareerTitle(career) {
    // Check for Career column first (matches CSV structure)
    if (career['Career']) return career['Career'];
    for (const key of ['Job Title', 'Title', 'Position', 'Role']) {
        if (career[key]) return career[key];
    }
    // Fallback: use first non-empty string value
    for (const value of Object.values(career)) {
        if (value && typeof value === 'string' && value.trim()) {
            return value;
        }
    }
    return 'Career Path';
}

function getCareerDescription(career) {
    // Build description from available fields
    const field = getCareerField(career);
    const title = getCareerTitle(career);
    const parts = [];
    
    if (field) parts.push(`Field: ${field}`);
    if (career['GPA']) parts.push(`GPA: ${career['GPA']}`);
    if (career['Extracurricular_Activities']) parts.push(`Extracurricular Activities: ${career['Extracurricular_Activities']}`);
    if (career['Internships']) parts.push(`Internships: ${career['Internships']}`);
    if (career['Projects']) parts.push(`Projects: ${career['Projects']}`);
    
    if (parts.length > 0) {
        return parts.join(' | ');
    }
    
    // Fallback to standard description fields
    for (const key of ['Description', 'Overview', 'Summary', 'About']) {
        if (career[key]) return career[key];
    }
    return `Career path in ${field || 'various fields'}.`;
}

function getCareerSalary(career) {
    // CSV doesn't have salary, but show GPA as indicator
    if (career['GPA']) {
        return `GPA: ${career['GPA']}`;
    }
    
    // Fallback to standard salary fields
    for (const key of ['Salary', 'Average Salary', 'Salary Range', 'Pay', 'Compensation']) {
        if (career[key]) return career[key];
    }
    return null;
}

function getCareerEducation(career) {
    // Check for education-related fields from CSV
    if (career['Field_Specific_Courses']) {
        return `Field-Specific Courses: ${career['Field_Specific_Courses']}`;
    }
    if (career['Research_Experience']) {
        return `Research Experience: ${career['Research_Experience']}`;
    }
    
    // Fallback to standard education fields
    for (const key of ['Education', 'Education Required', 'Degree', 'Qualification']) {
        if (career[key]) return career[key];
    }
    return null;
}

function getCareerSkills(career) {
    // Build skills list from CSV columns
    const skills = [];
    if (career['Coding_Skills']) skills.push(`Coding Skills: ${career['Coding_Skills']}`);
    if (career['Communication_Skills']) skills.push(`Communication: ${career['Communication_Skills']}`);
    if (career['Problem_Solving_Skills']) skills.push(`Problem Solving: ${career['Problem_Solving_Skills']}`);
    if (career['Teamwork_Skills']) skills.push(`Teamwork: ${career['Teamwork_Skills']}`);
    if (career['Analytical_Skills']) skills.push(`Analytical: ${career['Analytical_Skills']}`);
    if (career['Presentation_Skills']) skills.push(`Presentation: ${career['Presentation_Skills']}`);
    if (career['Networking_Skills']) skills.push(`Networking: ${career['Networking_Skills']}`);
    
    if (skills.length > 0) return skills;
    
    // Fallback to standard skills fields
    for (const key of ['Skills', 'Skills Required', 'Required Skills', 'Technical Skills']) {
        if (career[key]) {
            const skillData = career[key];
            if (typeof skillData === 'string') {
                return skillData.split(/[,;|]/).map(s => s.trim()).filter(s => s);
            }
            return skillData;
        }
    }
    return null;
}

function getCareerRequirements(career) {
    for (const key of ['Requirements', 'Job Requirements', 'Qualifications']) {
        if (career[key]) {
            const reqs = career[key];
            if (typeof reqs === 'string') {
                return reqs.split(/[,;|]/).map(r => r.trim()).filter(r => r);
            }
            return reqs;
        }
    }
    return null;
}

function getCareerResponsibilities(career) {
    for (const key of ['Responsibilities', 'Duties', 'Key Responsibilities']) {
        if (career[key]) {
            const resp = career[key];
            if (typeof resp === 'string') {
                return resp.split(/[,;|]/).map(r => r.trim()).filter(r => r);
            }
            return resp;
        }
    }
    return null;
}

function getOtherFields(career) {
    const excludedKeys = ['Field', 'Category', 'Career Field', 'Industry', 'Domain',
                          'Job Title', 'Title', 'Position', 'Career', 'Role',
                          'Description', 'Overview', 'Summary', 'About',
                          'Salary', 'Average Salary', 'Salary Range', 'Pay', 'Compensation',
                          'Education', 'Education Required', 'Degree', 'Qualification',
                          'Skills', 'Skills Required', 'Required Skills', 'Technical Skills',
                          'Requirements', 'Job Requirements', 'Qualifications',
                          'Responsibilities', 'Duties', 'Key Responsibilities',
                          'GPA', 'Coding_Skills', 'Communication_Skills', 'Problem_Solving_Skills',
                          'Teamwork_Skills', 'Analytical_Skills', 'Presentation_Skills',
                          'Networking_Skills', 'Field_Specific_Courses', 'Research_Experience'];
    
    const otherFields = [];
    for (const [key, value] of Object.entries(career)) {
        if (!excludedKeys.includes(key) && value !== null && value !== undefined && 
            value !== 'nan' && value !== 'NaN' && String(value).trim() !== '') {
            otherFields.push({ key, value: String(value) });
        }
    }
    return otherFields;
}

function formatList(items) {
    if (!items) return '';
    if (typeof items === 'string') {
        items = items.split(/[,;|]/).map(i => i.trim()).filter(i => i);
    }
    if (Array.isArray(items)) {
        return items.map(item => `<li>${escapeHtml(String(item))}</li>`).join('');
    }
    return '';
}

function updateResultsCount(count) {
    const countElement = document.getElementById('resultsCount');
    if (countElement) {
        countElement.textContent = count || 0;
    }
}

function showLoading() {
    const loading = document.getElementById('loadingIndicator');
    const grid = document.getElementById('careersGrid');
    if (loading) loading.style.display = 'block';
    if (grid) grid.style.display = 'none';
}

function hideLoading() {
    const loading = document.getElementById('loadingIndicator');
    if (loading) loading.style.display = 'none';
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
