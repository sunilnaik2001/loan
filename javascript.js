// ========================================
// Bank Data - Static JSON data for comparison
// ========================================
const bankData = [
    {
        id: 1,
        name: "HDFC Bank",
        interestRate: 10.5,
        loanRange: "₹50,000 - ₹40,00,000",
        processingFee: "2% of loan amount",
        minFee: 1000,
        maxFee: 50000,
        tenure: [12, 24, 36, 48, 60],
        loanRangeType: "medium"
    },
    {
        id: 2,
        name: "ICICI Bank",
        interestRate: 10.75,
        loanRange: "₹50,000 - ₹50,00,000",
        processingFee: "2.25% of loan amount",
        minFee: 1000,
        maxFee: 55000,
        tenure: [12, 24, 36, 48, 60, 72],
        loanRangeType: "medium"
    },
    {
        id: 3,
        name: "Axis Bank",
        interestRate: 10.25,
        loanRange: "₹50,000 - ₹40,00,000",
        processingFee: "1.5% of loan amount",
        minFee: 1500,
        maxFee: 45000,
        tenure: [12, 24, 36, 48, 60],
        loanRangeType: "medium"
    },
    {
        id: 4,
        name: "State Bank of India",
        interestRate: 9.85,
        loanRange: "₹25,000 - ₹20,00,000",
        processingFee: "1% of loan amount",
        minFee: 1000,
        maxFee: 10000,
        tenure: [12, 24, 36, 48, 60],
        loanRangeType: "low"
    },
    {
        id: 5,
        name: "Kotak Mahindra Bank",
        interestRate: 10.99,
        loanRange: "₹50,000 - ₹30,00,000",
        processingFee: "2.5% of loan amount",
        minFee: 1000,
        maxFee: 50000,
        tenure: [12, 24, 36, 48, 60],
        loanRangeType: "medium"
    },
    {
        id: 6,
        name: "Bajaj Finserv",
        interestRate: 11.5,
        loanRange: "₹1,00,000 - ₹25,00,000",
        processingFee: "2.99% of loan amount",
        minFee: 1500,
        maxFee: 60000,
        tenure: [12, 24, 36, 48, 60, 72],
        loanRangeType: "medium"
    },
    {
        id: 7,
        name: "IDFC First Bank",
        interestRate: 10.49,
        loanRange: "₹25,000 - ₹40,00,000",
        processingFee: "1.99% of loan amount",
        minFee: 1000,
        maxFee: 50000,
        tenure: [12, 24, 36, 48, 60],
        loanRangeType: "medium"
    },
    {
        id: 8,
        name: "Yes Bank",
        interestRate: 11.25,
        loanRange: "₹50,000 - ₹40,00,000",
        processingFee: "2.25% of loan amount",
        minFee: 1000,
        maxFee: 50000,
        tenure: [12, 24, 36, 48, 60],
        loanRangeType: "medium"
    },
    {
        id: 9,
        name: "PNB",
        interestRate: 9.75,
        loanRange: "₹25,000 - ₹15,00,000",
        processingFee: "1.5% of loan amount",
        minFee: 1000,
        maxFee: 15000,
        tenure: [12, 24, 36, 48, 60],
        loanRangeType: "low"
    },
    {
        id: 10,
        name: "Bank of Baroda",
        interestRate: 10.0,
        loanRange: "₹50,000 - ₹10,00,000",
        processingFee: "1.25% of loan amount",
        minFee: 1000,
        maxFee: 25000,
        tenure: [12, 24, 36, 48, 60],
        loanRangeType: "low"
    }
];

// ========================================
// DOM Elements
// ========================================
const navMenu = document.getElementById('navMenu');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const loanApplicationForm = document.getElementById('loanApplicationForm');
const successModal = document.getElementById('successModal');
const modalClose = document.getElementById('modalClose');
const modalOkBtn = document.getElementById('modalOkBtn');
const comparisonTableBody = document.getElementById('comparisonTableBody');
const sortBy = document.getElementById('sortBy');
const filterTenure = document.getElementById('filterTenure');
const filterLoanAmount = document.getElementById('filterLoanAmount');
const contactButton = document.getElementById('contactButton');
const contactPopup = document.getElementById('contactPopup');
const popupClose = document.getElementById('popupClose');
const faqItems = document.querySelectorAll('.faq-item');

// EMI Calculator elements
const calcLoanAmount = document.getElementById('calcLoanAmount');
const calcLoanAmountRange = document.getElementById('calcLoanAmountRange');
const calcInterestRate = document.getElementById('calcInterestRate');
const calcInterestRateRange = document.getElementById('calcInterestRateRange');
const calcTenure = document.getElementById('calcTenure');
const calcTenureRange = document.getElementById('calcTenureRange');
const calcTenureUnit = document.getElementById('calcTenureUnit');
const monthlyEMI = document.getElementById('monthlyEMI');
const totalInterest = document.getElementById('totalInterest');
const totalPayment = document.getElementById('totalPayment');

// Pre-Approval Checker elements
const preApprovalForm = document.getElementById('pre-approval-form');
const checkEligibilityBtn = document.getElementById('checkEligibilityBtn');
const monthlyIncomeInput = document.getElementById('monthlyIncome');
const existingEMIInput = document.getElementById('existingEMI');
const creditScoreInput = document.getElementById('creditScore');
const approvalResultEl = document.getElementById('approval-result');
const approvalSuccessDetails = document.getElementById('approval-success-details');
const eligibleAmountDisplay = document.getElementById('eligible-amount-display');
const monthlyEmiDisplay = document.getElementById('monthly-emi-display');
const interestRateDisplay = document.getElementById('interest-rate-display');
const tenureDisplay = document.getElementById('tenure-display');
const totalInterestDisplay = document.getElementById('total-interest-display');
const totalPaymentDisplay = document.getElementById('total-payment-display');

// New Recommendation Form Elements
const approvalRecommendationForm = document.getElementById('approval-recommendation-form-wrapper');
const recommendationForm = document.getElementById('recommendation-form');
const inPersonToggle = document.getElementById('in-person-toggle');
const recomAddressWrapper = document.getElementById('recom-address-wrapper');
const recomAddress = document.getElementById('recom-address');
const recomMobile = document.getElementById('recom-mobile');
const recomEmail = document.getElementById('recom-email');
const recomDate = document.getElementById('recom-date');
const recomTime = document.getElementById('recom-time');
const recomNotes = document.getElementById('recom-notes');

// New Confirmation Screen Elements
const appointmentConfirmationScreen = document.getElementById('appointment-confirmation-screen');
const confirmDatetime = document.getElementById('confirm-datetime');
const confirmContact = document.getElementById('confirm-contact');
const confirmAddressWrapper = document.getElementById('confirm-address-wrapper');
const confirmAddressDetails = document.getElementById('confirm-address-details');

// --- NEW: Add a global reference to the Required Loan Amount input so handlers can access it ---
const requiredLoanAmountInput = document.getElementById('requiredLoanAmount');

// ========================================
// Mobile Menu Toggle
// ========================================
mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// ========================================
// Smooth Scrolling for Navigation Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// Navbar Scroll Effect
// ========================================
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ========================================
// Form Validation
// ========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[6-9]\d{9}$/;
    return re.test(phone.replace(/\D/g, ''));
}

function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.style.borderColor = 'var(--error-color)';
    error.textContent = message;
}

function clearError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.style.borderColor = 'var(--border-color)';
    error.textContent = '';
}

// Real-time validation
document.getElementById('email').addEventListener('blur', function() {
    const email = this.value.trim();
    if (email && !validateEmail(email)) {
        showError('email', 'emailError', 'Please enter a valid email address');
    } else {
        clearError('email', 'emailError');
    }
});

document.getElementById('phone').addEventListener('blur', function() {
    const phone = this.value.trim();
    if (phone && !validatePhone(phone)) {
        showError('phone', 'phoneError', 'Please enter a valid 10-digit phone number');
    } else {
        clearError('phone', 'phoneError');
    }
});

document.getElementById('loanAmount').addEventListener('blur', function() {
    const amount = parseFloat(this.value);
    if (amount && (amount < 10000 || amount > 5000000)) {
        showError('loanAmount', 'loanAmountError', 'Loan amount must be between ₹10,000 and ₹50,00,000');
    } else {
        clearError('loanAmount', 'loanAmountError');
    }
});

// ========================================
// Loan Application Form Submission
// ========================================
loanApplicationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const loanAmount = document.getElementById('loanAmount').value;
    const tenure = document.getElementById('tenure').value;
    const annualIncome = document.getElementById('annualIncome').value;
    const city = document.getElementById('city').value.trim();
    const employmentType = document.getElementById('employmentType').value;
    
    // Validation flags
    let isValid = true;
    
    // Validate Full Name
    if (!fullName || fullName.length < 3) {
        showError('fullName', 'fullNameError', 'Please enter your full name (minimum 3 characters)');
        isValid = false;
    } else {
        clearError('fullName', 'fullNameError');
    }
    
    // Validate Email
    if (!email) {
        showError('email', 'emailError', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('email', 'emailError', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError('email', 'emailError');
    }
    
    // Validate Phone
    if (!phone) {
        showError('phone', 'phoneError', 'Phone number is required');
        isValid = false;
    } else if (!validatePhone(phone)) {
        showError('phone', 'phoneError', 'Please enter a valid 10-digit phone number');
        isValid = false;
    } else {
        clearError('phone', 'phoneError');
    }
    
    // Validate Loan Amount
    const loanAmountNum = parseFloat(loanAmount);
    if (!loanAmount || loanAmountNum < 10000 || loanAmountNum > 5000000) {
        showError('loanAmount', 'loanAmountError', 'Loan amount must be between ₹10,000 and ₹50,00,000');
        isValid = false;
    } else {
        clearError('loanAmount', 'loanAmountError');
    }
    
    // Validate Tenure
    if (!tenure) {
        showError('tenure', 'tenureError', 'Please select a tenure');
        isValid = false;
    } else {
        clearError('tenure', 'tenureError');
    }
    
    // Validate Annual Income
    const annualIncomeNum = parseFloat(annualIncome);
    if (!annualIncome || annualIncomeNum < 100000) {
        showError('annualIncome', 'annualIncomeError', 'Annual income must be at least ₹1,00,000');
        isValid = false;
    } else {
        clearError('annualIncome', 'annualIncomeError');
    }
    
    // Validate City
    if (!city || city.length < 2) {
        showError('city', 'cityError', 'Please enter a valid city name');
        isValid = false;
    } else {
        clearError('city', 'cityError');
    }
    
    // Validate Employment Type
    if (!employmentType) {
        showError('employmentType', 'employmentTypeError', 'Please select an employment type');
        isValid = false;
    } else {
        clearError('employmentType', 'employmentTypeError');
    }
    
    // If validation passes, show success modal
    if (isValid) {
        // In a real application, you would send this data to a backend
        console.log('Form Data:', {
            fullName,
            email,
            phone,
            loanAmount: loanAmountNum,
            tenure,
            annualIncome: annualIncomeNum,
            city,
            employmentType
        });
        
        // Show success modal
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Reset form
        loanApplicationForm.reset();
    }
});

// ========================================
// Modal Close Handlers
// ========================================
function closeModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);
modalOkBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
successModal.addEventListener('click', function(e) {
    if (e.target === successModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && successModal.classList.contains('active')) {
        closeModal();
    }
});

// ========================================
// Bank Comparison Table Functions
// ========================================
let filteredBankData = [...bankData];

function renderComparisonTable() {
    comparisonTableBody.innerHTML = '';
    
    if (filteredBankData.length === 0) {
        comparisonTableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No banks found matching your criteria.</td></tr>';
        return;
    }
    
    filteredBankData.forEach(bank => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="bank-name">${bank.name}</td>
            <td class="interest-rate">${bank.interestRate}%</td>
            <td>${bank.loanRange}</td>
            <td>${bank.processingFee}</td>
            <td>${bank.tenure.join(', ')} months</td>
            <td><button class="apply-btn" onclick="scrollToApplication()">Apply Now</button></td>
        `;
        comparisonTableBody.appendChild(row);
    });
}

function sortBanks(criteria) {
    filteredBankData.sort((a, b) => {
        switch(criteria) {
            case 'rate-asc':
                return a.interestRate - b.interestRate;
            case 'rate-desc':
                return b.interestRate - a.interestRate;
            case 'fee-asc':
                return a.minFee - b.minFee;
            case 'fee-desc':
                return b.minFee - a.minFee;
            default:
                return 0;
        }
    });
    renderComparisonTable();
}

function filterByTenure(tenure) {
    if (tenure === 'all') {
        filteredBankData = [...bankData];
    } else {
        const tenureNum = parseInt(tenure);
        filteredBankData = bankData.filter(bank => bank.tenure.includes(tenureNum));
    }
    applyFilters();
}

function filterByLoanAmount(range) {
    if (range === 'all') {
        filteredBankData = [...bankData];
    } else {
        filteredBankData = bankData.filter(bank => bank.loanRangeType === range);
    }
    applyFilters();
}

function applyFilters() {
    const sortValue = sortBy.value;
    const tenureValue = filterTenure.value;
    const loanAmountValue = filterLoanAmount.value;
    
    // Apply tenure filter
    if (tenureValue !== 'all') {
        const tenureNum = parseInt(tenureValue);
        filteredBankData = bankData.filter(bank => bank.tenure.includes(tenureNum));
    } else {
        filteredBankData = [...bankData];
    }
    
    // Apply loan amount filter
    if (loanAmountValue !== 'all') {
        filteredBankData = filteredBankData.filter(bank => bank.loanRangeType === loanAmountValue);
    }
    
    // Apply sorting
    sortBanks(sortValue);
}

// Event listeners for filters and sorting
sortBy.addEventListener('change', function() {
    sortBanks(this.value);
});

filterTenure.addEventListener('change', function() {
    applyFilters();
});

filterLoanAmount.addEventListener('change', function() {
    applyFilters();
});

// Function to scroll to application form
function scrollToApplication() {
    document.getElementById('application').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Initial render
renderComparisonTable();

// ========================================
// EMI Calculator Functions
// ========================================
function calculateEMI() {
    // Get values from inputs
    let principal = parseFloat(calcLoanAmount.value) || 500000;
    let annualRate = parseFloat(calcInterestRate.value) || 12;
    let tenureValue = parseFloat(calcTenure.value) || 60;
    let tenureUnit = calcTenureUnit.value;
    
    // Convert tenure to months if in years
    let tenureMonths = tenureUnit === 'years' ? tenureValue * 12 : tenureValue;
    
    // Ensure minimum and maximum values
    principal = Math.max(10000, Math.min(5000000, principal));
    annualRate = Math.max(5, Math.min(30, annualRate));
    tenureMonths = Math.max(6, Math.min(84, tenureMonths));
    
    // Convert annual rate to monthly rate (divide by 12 and by 100)
    const monthlyRate = (annualRate / 12) / 100;
    
    // EMI Formula: EMI = [P × r × (1+r)^n] / [(1+r)^n – 1]
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / 
                (Math.pow(1 + monthlyRate, tenureMonths) - 1);
    
    // Calculate total amount and interest
    const totalAmount = emi * tenureMonths;
    const totalInterestAmount = totalAmount - principal;
    
    // Update display
    monthlyEMI.textContent = `₹${emi.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    totalInterest.textContent = `₹${totalInterestAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    totalPayment.textContent = `₹${totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    
    // Update range sliders to match input values
    calcLoanAmountRange.value = principal;
    calcInterestRateRange.value = annualRate;
    calcTenureRange.value = tenureValue;
}

// Sync range sliders with number inputs
calcLoanAmount.addEventListener('input', function() {
    calcLoanAmountRange.value = this.value;
    calculateEMI();
});

calcLoanAmountRange.addEventListener('input', function() {
    calcLoanAmount.value = this.value;
    calculateEMI();
});

calcInterestRate.addEventListener('input', function() {
    calcInterestRateRange.value = this.value;
    calculateEMI();
});

calcInterestRateRange.addEventListener('input', function() {
    calcInterestRate.value = this.value;
    calculateEMI();
});

calcTenure.addEventListener('input', function() {
    calcTenureRange.value = this.value;
    calculateEMI();
});

calcTenureRange.addEventListener('input', function() {
    calcTenure.value = this.value;
    calculateEMI();
});

calcTenureUnit.addEventListener('change', calculateEMI);

// Initial calculation
calculateEMI();

// ========================================
// Pre-Approval Checker Functionality
// ========================================
// Replace the old, broken block with a single, clear handler using the new 3-tier logic.
if (preApprovalForm && approvalResultEl && approvalSuccessDetails && approvalRecommendationForm && appointmentConfirmationScreen) {
    preApprovalForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get values from inputs
        const income = parseFloat(monthlyIncomeInput.value) || 0;
        const emi = parseFloat(existingEMIInput.value) || 0;
        const score = creditScoreInput.value;
        const requiredAmount = parseFloat(requiredLoanAmountInput ? requiredLoanAmountInput.value : NaN);

        // Basic validation (all fields must be valid numbers / selected)
        if (income <= 0 || emi < 0 || !score || isNaN(requiredAmount) || requiredAmount <= 0) {
            alert('Please fill in all fields with valid numbers.');
            return;
        }

        // Field-specific UI validation (keep existing UX)
        if (income <= 0) {
            showError('monthlyIncome', 'monthlyIncomeError', 'Please enter a valid monthly income');
            monthlyIncomeInput.style.borderColor = 'var(--error-color)';
            return;
        } else {
            clearError('monthlyIncome', 'monthlyIncomeError');
            monthlyIncomeInput.style.borderColor = 'var(--border-color)';
        }

        if (emi < 0) {
            showError('existingEMI', 'existingEMIError', 'EMI cannot be negative');
            existingEMIInput.style.borderColor = 'var(--error-color)';
            return;
        } else {
            clearError('existingEMI', 'existingEMIError');
            existingEMIInput.style.borderColor = 'var(--border-color)';
        }

        if (!score) {
            showError('creditScore', 'creditScoreError', 'Please select a credit score');
            creditScoreInput.style.borderColor = 'var(--error-color)';
            return;
        } else {
            clearError('creditScore', 'creditScoreError');
            creditScoreInput.style.borderColor = 'var(--border-color)';
        }

        // Constants for calculation
        const r = 0.01; // monthly rate (approx: 12% p.a. / 12)
        const n = 60;   // standard 60 months used for eligibility calculation

        // Determine maximum allowed Debt-to-Income (DTI) ratio based on credit score
        let maxDTI = 0.0;
        if (score === 'excellent') {
            maxDTI = 0.55;
        } else if (score === 'good') {
            maxDTI = 0.50;
        } else if (score === 'fair') {
            maxDTI = 0.40;
        }
        // 'poor' remains 0.0

        // Calculate the maximum affordable EMI
        const maxAffordableEMI = (income * maxDTI) - emi;

        // --- THIS IS THE NEW LOGIC BLOCK TO INSERT ---
        // Ensure 'P' is calculated before this block
        const P = (maxAffordableEMI * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));

        // First, hide all possible result panels
        if (approvalSuccessDetails) approvalSuccessDetails.classList.add('hidden');
        if (approvalRecommendationForm) approvalRecommendationForm.classList.add('hidden');
        if (appointmentConfirmationScreen) appointmentConfirmationScreen.classList.add('hidden');

        // TRIGGER 1: Initial Ineligibility (Low Score or High DTI)
        // This shows the recommendation form.
        if (maxDTI === 0.0 || maxAffordableEMI <= 0 || score === 'fair' || score === 'poor') {
            approvalRecommendationForm.classList.remove('hidden');

        } 
        // TRIGGER 2: Eligible AND Loan Amount MATCHES
        // This shows the success panel.
        else if (requiredAmount === P) { 
            const monthlyEMIAmount = maxAffordableEMI;
            const interestRate = r * 12 * 100;
            const tenure = n;
            const totalPayment = monthlyEMIAmount * tenure;
            const totalInterest = totalPayment - P;

            eligibleAmountDisplay.textContent = formatCurrency(P);
            monthlyEmiDisplay.textContent = formatCurrency(monthlyEMIAmount);
            interestRateDisplay.textContent = `${interestRate.toFixed(1)}% p.a.`;
            tenureDisplay.textContent = `${tenure} months`;
            totalInterestDisplay.textContent = formatCurrency(totalInterest);
            totalPaymentDisplay.textContent = formatCurrency(totalPayment);

            approvalSuccessDetails.classList.remove('hidden');
        }
        // TRIGGER 3: Eligible BUT Loan Amount MISMATCH
        // This also shows the recommendation form.
        else { 
            approvalRecommendationForm.classList.remove('hidden');
        }

        // Finally, un-hide the main result wrapper to show whichever panel was chosen
        approvalResultEl.classList.remove('hidden');

        // Scroll to result for better UX
        approvalResultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        // --- END OF NEW LOGIC BLOCK ---
    });
}

// ========================================
// In-Person Meeting Toggle Functionality
// ========================================
if (inPersonToggle && recomAddressWrapper && recomAddress) {
    inPersonToggle.addEventListener('change', () => {
        if (inPersonToggle.checked) {
            recomAddressWrapper.classList.remove('hidden');
            recomAddress.required = true; // Make address required if checked
        } else {
            recomAddressWrapper.classList.add('hidden');
            recomAddress.required = false; // Make address optional if not checked
            recomAddress.value = ''; // Clear the address value
        }
    });
}

// ========================================
// Recommendation Form Submission
// ========================================
if (recommendationForm) {
    recommendationForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop the form from actually submitting
        
        // Get all the values from the form
        const mobile = recomMobile.value.trim();
        const email = recomEmail.value.trim();
        const date = recomDate.value;
        const time = recomTime.value;
        const address = recomAddress.value.trim();
        const notes = recomNotes.value.trim();
        
        // Basic validation
        let isValid = true;
        
        // Validate mobile
        if (!mobile || !validatePhone(mobile)) {
            showError('recom-mobile', 'recom-mobile-error', 'Please enter a valid 10-digit phone number');
            isValid = false;
        } else {
            clearError('recom-mobile', 'recom-mobile-error');
        }
        
        // Validate email
        if (!email || !validateEmail(email)) {
            showError('recom-email', 'recom-email-error', 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError('recom-email', 'recom-email-error');
        }
        
        // Validate date
        if (!date) {
            showError('recom-date', 'recom-date-error', 'Please select a preferred date');
            isValid = false;
        } else {
            clearError('recom-date', 'recom-date-error');
        }
        
        // Validate time
        if (!time) {
            showError('recom-time', 'recom-time-error', 'Please select a preferred time');
            isValid = false;
        } else {
            clearError('recom-time', 'recom-time-error');
        }
        
        // Validate address if in-person meeting is selected
        if (inPersonToggle && inPersonToggle.checked) {
            if (!address || address.length < 10) {
                showError('recom-address', 'recom-address-error', 'Please enter a valid address (minimum 10 characters)');
                isValid = false;
            } else {
                clearError('recom-address', 'recom-address-error');
            }
        }
        
        // If validation fails, don't proceed
        if (!isValid) {
            return;
        }
        
        // --- SIMULATE SUBMISSION ---
        // In a real app, you would send this data to a server.
        // For now, we just populate the confirmation screen.
        
        // Format date for display
        const dateObj = new Date(date);
        const formattedDate = dateObj.toLocaleDateString('en-IN', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        // Format time for display
        const timeObj = new Date(`2000-01-01T${time}`);
        const formattedTime = timeObj.toLocaleTimeString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });
        
        // Populate confirmation details
        if (confirmDatetime) {
            confirmDatetime.textContent = `${formattedDate} at ${formattedTime}`;
        }
        
        if (confirmContact) {
            confirmContact.textContent = `Mobile: ${mobile} | Email: ${email}`;
        }
        
        // Check if address was provided
        if (inPersonToggle && inPersonToggle.checked && address) {
            if (confirmAddressDetails) {
                confirmAddressDetails.textContent = `Our expert will meet you at: ${address}`;
            }
            if (confirmAddressWrapper) {
                confirmAddressWrapper.classList.remove('hidden');
            }
        } else {
            if (confirmAddressWrapper) {
                confirmAddressWrapper.classList.add('hidden');
            }
        }
        
        // Hide the form and show the confirmation screen
        if (approvalRecommendationForm) {
            approvalRecommendationForm.classList.add('hidden');
        }
        if (appointmentConfirmationScreen) {
            appointmentConfirmationScreen.classList.remove('hidden');
            approvalResultEl.style.background = '#f0fdf4'; // Light green background for confirmation
        }
        
        // Scroll to confirmation for better UX
        appointmentConfirmationScreen.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Log the submission (for debugging - remove in production)
        console.log('Appointment booked:', {
            mobile,
            email,
            date,
            time,
            address: inPersonToggle && inPersonToggle.checked ? address : 'Not provided',
            notes: notes || 'No notes'
        });
    });
}

// ========================================
// FAQ Accordion Functionality
// ========================================
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other FAQ items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// ========================================
// Floating Contact Button
// ========================================
contactButton.addEventListener('click', () => {
    contactPopup.classList.toggle('active');
});

popupClose.addEventListener('click', () => {
    contactPopup.classList.remove('active');
});

// Close popup when clicking outside
document.addEventListener('click', (e) => {
    if (!contactButton.contains(e.target) && !contactPopup.contains(e.target)) {
        contactPopup.classList.remove('active');
    }
});

// ========================================
// Format Number Inputs
// ========================================
function formatCurrencyInput(input) {
    input.addEventListener('input', function() {
        let value = this.value.replace(/,/g, '');
        if (value) {
            this.value = parseFloat(value).toLocaleString('en-IN');
        }
    });
}

// ========================================
// Initialize on Page Load
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const requiredLoanAmountInput = document.getElementById('requiredLoanAmount');

    // Calculate initial EMI
    calculateEMI();
    
    // Render comparison table
    renderComparisonTable();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Set minimum date for appointment booking (today's date)
    if (recomDate) {
        const today = new Date().toISOString().split('T')[0];
        recomDate.setAttribute('min', today);
    }
    
    // Initialize quick EMI calculator
    const quickLoanAmount = document.getElementById('quickLoanAmount');
    const quickInterestRate = document.getElementById('quickInterestRate');
    const quickTenure = document.getElementById('quickTenure');
    
    if (quickLoanAmount) {
        quickLoanAmount.addEventListener('input', calculateQuickEMI);
        calculateQuickEMI();
    }
    if (quickInterestRate) {
        quickInterestRate.addEventListener('input', calculateQuickEMI);
    }
    if (quickTenure) {
        quickTenure.addEventListener('input', calculateQuickEMI);
    }
    
    // Initialize carousels
    initBankCarousel();
    initTestimonialsCarousel();
});

// ========================================
// Accessibility: Keyboard Navigation
// ========================================
document.addEventListener('keydown', function(e) {
    // Close contact popup with Escape key
    if (e.key === 'Escape' && contactPopup.classList.contains('active')) {
        contactPopup.classList.remove('active');
    }
});

// ========================================
// Utility Functions
// ========================================
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// Expose scrollToApplication globally for use in table buttons
window.scrollToApplication = scrollToApplication;

// ========================================
// Quick EMI Calculator (Dashboard)
// ========================================
function calculateQuickEMI() {
    const loanAmount = parseFloat(document.getElementById('quickLoanAmount')?.value) || 500000;
    const interestRate = parseFloat(document.getElementById('quickInterestRate')?.value) || 12;
    const tenure = parseFloat(document.getElementById('quickTenure')?.value) || 60;
    
    if (!loanAmount || !interestRate || !tenure) return;
    
    const monthlyRate = interestRate / 12 / 100;
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                (Math.pow(1 + monthlyRate, tenure) - 1);
    
    const quickEMIElement = document.getElementById('quickEMI');
    if (quickEMIElement) {
        quickEMIElement.textContent = formatCurrency(emi);
    }
}

// Quick calculator event listeners (will be added in main DOMContentLoaded)

// ========================================
// Bank Comparison Carousel
// ========================================
function initBankCarousel() {
    const track = document.getElementById('bankCardsTrack');
    const prevBtn = document.getElementById('bankCarouselPrev');
    const nextBtn = document.getElementById('bankCarouselNext');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    
    if (!track || !prevBtn || !nextBtn) return;
    
    let currentIndex = 0;
    let cardsPerView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    const totalCards = bankData.length;
    let maxIndex = Math.max(0, totalCards - cardsPerView);
    
    // Create bank cards
    function createBankCards() {
        track.innerHTML = '';
        bankData.forEach((bank, index) => {
            const card = document.createElement('div');
            card.className = 'bank-card';
            card.innerHTML = `
                <img src="https://via.placeholder.com/80x80?text=${encodeURIComponent(bank.name)}" alt="${bank.name}" class="bank-logo">
                <h4>${bank.name}</h4>
                <div class="bank-detail">
                    <span class="bank-detail-label">Max Loan Amount</span>
                    <span class="bank-detail-value">${bank.loanRange}</span>
                </div>
                <div class="bank-detail">
                    <span class="bank-detail-label">Interest Rate</span>
                    <span class="bank-detail-value">${bank.interestRate}% p.a.</span>
                </div>
                <div class="bank-detail">
                    <span class="bank-detail-label">Tenure</span>
                    <span class="bank-detail-value">${bank.tenure.join(', ')} months</span>
                </div>
                <div class="bank-detail">
                    <span class="bank-detail-label">Part-Payment</span>
                    <span class="bank-detail-value">Available</span>
                </div>
                <div class="bank-detail">
                    <span class="bank-detail-label">Pre-Closing Charges</span>
                    <span class="bank-detail-value">As per policy</span>
                </div>
                <div class="bank-detail">
                    <span class="bank-detail-label">Foreclosure Charges</span>
                    <span class="bank-detail-value">As per policy</span>
                </div>
            `;
            track.appendChild(card);
        });
    }
    
    // Create indicators
    function createIndicators() {
        if (!indicatorsContainer) return;
        indicatorsContainer.innerHTML = '';
        const totalIndicators = Math.ceil(totalCards / cardsPerView);
        for (let i = 0; i < totalIndicators; i++) {
            const indicator = document.createElement('div');
            indicator.className = 'indicator' + (i === 0 ? ' active' : '');
            indicator.addEventListener('click', () => {
                currentIndex = i * cardsPerView;
                updateCarousel();
            });
            indicatorsContainer.appendChild(indicator);
        }
    }
    
    // Update carousel position
    function updateCarousel() {
        const cardWidth = track.querySelector('.bank-card')?.offsetWidth || 320;
        const gap = 24; // 1.5rem in pixels
        const translateX = -(currentIndex * (cardWidth + gap));
        track.style.transform = `translateX(${translateX}px)`;
        
        // Update buttons
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= maxIndex;
        
        // Update indicators
        const activeIndicator = Math.floor(currentIndex / cardsPerView);
        indicatorsContainer?.querySelectorAll('.indicator').forEach((ind, idx) => {
            ind.classList.toggle('active', idx === activeIndicator);
        });
    }
    
    // Event listeners
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex = Math.max(0, currentIndex - cardsPerView);
            updateCarousel();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex = Math.min(maxIndex, currentIndex + cardsPerView);
            updateCarousel();
        }
    });
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const newCardsPerView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
            if (newCardsPerView !== cardsPerView) {
                cardsPerView = newCardsPerView;
                maxIndex = Math.max(0, totalCards - cardsPerView);
                createIndicators();
                currentIndex = Math.min(currentIndex, maxIndex);
                updateCarousel();
            }
        }, 250);
    });
    
    // Initialize
    createBankCards();
    createIndicators();
    updateCarousel();
}

// ========================================
// Testimonials Carousel
// ========================================
function initTestimonialsCarousel() {
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    const indicatorsContainer = document.getElementById('testimonialIndicators');
    
    if (!track || !prevBtn || !nextBtn) return;
    
    let currentIndex = 0;
    const testimonials = track.querySelectorAll('.testimonial-card');
    const totalTestimonials = testimonials.length;
    
    // Create indicators
    function createIndicators() {
        if (!indicatorsContainer) return;
        indicatorsContainer.innerHTML = '';
        for (let i = 0; i < totalTestimonials; i++) {
            const indicator = document.createElement('div');
            indicator.className = 'indicator' + (i === 0 ? ' active' : '');
            indicator.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
            });
            indicatorsContainer.appendChild(indicator);
        }
    }
    
    // Update carousel position
    function updateCarousel() {
        const cardWidth = track.offsetWidth;
        const translateX = -(currentIndex * cardWidth);
        track.style.transform = `translateX(${translateX}px)`;
        
        // Update buttons
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === totalTestimonials - 1;
        
        // Update indicators
        indicatorsContainer?.querySelectorAll('.indicator').forEach((ind, idx) => {
            ind.classList.toggle('active', idx === currentIndex);
        });
    }
    
    // Event listeners
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentIndex < totalTestimonials - 1) {
            currentIndex++;
            updateCarousel();
        }
    });
    
    // Initialize
    createIndicators();
    updateCarousel();
}

// Carousels will be initialized in main DOMContentLoaded

