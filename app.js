/**
 * app.js - Main application logic for Thinkazoo
 * © 2025 Adam Gurley. All Rights Reserved.
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    const app = new ThinkazooApp();
    app.initialize();
});

// Main Application Class
class ThinkazooApp {
    constructor() {
        // Initialize state
        this.currentQuestionIndex = 0;
        this.userResponses = [];
        this.recommendations = [];
        this.currentRecommendation = null;
        
        // Initialize modules
        this.questionModule = window.questionModule;
        this.recommendationModule = window.recommendationModule;
        this.apiModule = window.apiModule;
        this.pdfModule = window.pdfModule;
        
        // Initialize user type (null until first question is answered)
        this.userType = null;
    }
    
    // Initialize the application
    initialize() {
        console.log('Initializing Thinkazoo application');
        
        // Initialize responses array
        this.questionModule.initializeResponses();
        this.userResponses = this.questionModule.userResponses;
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize UI components
        this.initializeUI();
    }
    
    // Set up event listeners
    setupEventListeners() {
        // Navigation links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', this.handleNavigation.bind(this));
        });
        
        // Mobile menu toggle
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', this.toggleMobileMenu.bind(this));
        }
        
        // Start assessment buttons
        document.querySelectorAll('.start-assessment-btn').forEach(button => {
            button.addEventListener('click', this.openAssessmentModal.bind(this));
        });
        
        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(button => {
            button.addEventListener('click', this.closeModal.bind(this));
        });
        
        // Start questions button
        const startQuestionsBtn = document.querySelector('.start-questions-btn');
        if (startQuestionsBtn) {
            startQuestionsBtn.addEventListener('click', this.startQuestions.bind(this));
        }
        
        // Next question button
        const nextQuestionBtn = document.getElementById('next-question-btn');
        if (nextQuestionBtn) {
            nextQuestionBtn.addEventListener('click', this.nextQuestion.bind(this));
        }
        
        // Previous question button
        const prevQuestionBtn = document.getElementById('prev-question-btn');
        if (prevQuestionBtn) {
            prevQuestionBtn.addEventListener('click', this.prevQuestion.bind(this));
        }
        
        // Restart assessment button
        const restartBtn = document.getElementById('restart-assessment-btn');
        if (restartBtn) {
            restartBtn.addEventListener('click', this.restartAssessment.bind(this));
        }
        
        // Save results button
        const saveResultsBtn = document.getElementById('save-results-btn');
        if (saveResultsBtn) {
            saveResultsBtn.addEventListener('click', this.saveResults.bind(this));
        }
        
        // Get premium plan button
        const getPremiumBtn = document.getElementById('get-premium-btn');
        if (getPremiumBtn) {
            getPremiumBtn.addEventListener('click', this.openPaymentModal.bind(this));
        }
        
        // Confirm payment button
        const confirmPaymentBtn = document.getElementById('confirm-payment-btn');
        if (confirmPaymentBtn) {
            confirmPaymentBtn.addEventListener('click', this.processPayment.bind(this));
        }
        
        // Cancel payment button
        const cancelPaymentBtn = document.getElementById('cancel-payment-btn');
        if (cancelPaymentBtn) {
            cancelPaymentBtn.addEventListener('click', this.closePaymentModal.bind(this));
        }
        
        // Testimonial slider controls
        const sliderPrev = document.querySelector('.slider-prev');
        const sliderNext = document.querySelector('.slider-next');
        const sliderDots = document.querySelectorAll('.slider-dots .dot');
        
        if (sliderPrev && sliderNext && sliderDots.length > 0) {
            sliderPrev.addEventListener('click', () => this.changeTestimonial('prev'));
            sliderNext.addEventListener('click', () => this.changeTestimonial('next'));
            
            sliderDots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.changeTestimonial(index));
            });
        }
    }
    
    // Initialize UI components
    initializeUI() {
        // Initialize testimonial slider
        this.currentTestimonial = 0;
        this.totalTestimonials = document.querySelectorAll('.testimonial-card').length;
        
        // Hide all testimonials except the first one
        document.querySelectorAll('.testimonial-card').forEach((card, index) => {
            if (index !== 0) {
                card.style.display = 'none';
            }
        });
    }
    
    // Handle navigation link clicks
    handleNavigation(event) {
        const href = event.currentTarget.getAttribute('href');
        
        // If it's a hash link, prevent default and scroll to the section
        if (href.startsWith('#')) {
            event.preventDefault();
            const targetSection = document.querySelector(href);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Close mobile menu if open
            this.closeMobileMenu();
        }
    }
    
    // Toggle mobile menu
    toggleMobileMenu() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.classList.toggle('visible');
        }
    }
    
    // Close mobile menu
    closeMobileMenu() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.classList.remove('visible');
        }
    }
    
    // Open assessment modal
    openAssessmentModal(event) {
        event.preventDefault();
        
        // Reset assessment state
        this.restartAssessment();
        
        // Show the modal
        const modal = document.getElementById('assessment-modal');
        if (modal) {
            modal.style.display = 'block';
            
            // Show welcome card, hide others
            document.getElementById('welcome-card').style.display = 'block';
            document.getElementById('question-card').style.display = 'none';
            document.getElementById('results-card').style.display = 'none';
        }
    }
    
    // Close modal
    closeModal(event) {
        const modal = event.target.closest('.modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }
    
    // Start questions
    startQuestions() {
        // Hide welcome card, show question card
        document.getElementById('welcome-card').style.display = 'none';
        document.getElementById('question-card').style.display = 'block';
        
        // Reset to first question
        this.currentQuestionIndex = 0;
        this.displayCurrentQuestion();
    }
    
    // Display current question
    displayCurrentQuestion() {
        const questions = this.questionModule.getQuestions();
        const currentQuestion = questions[this.currentQuestionIndex];
        
        if (!currentQuestion) {
            console.error('No question found for index:', this.currentQuestionIndex);
            return;
        }
        
        // Update question text
        const questionText = document.getElementById('question-text');
        if (questionText) {
            questionText.textContent = currentQuestion.text;
        }
        
        // Update options
        const optionsContainer = document.getElementById('options-container');
        if (optionsContainer) {
            // Clear existing options
            optionsContainer.innerHTML = '';
            
            // Add new options
            currentQuestion.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option';
                optionElement.textContent = option;
                
                // Check if this option is selected
                if (this.userResponses[this.currentQuestionIndex] === index) {
                    optionElement.classList.add('selected');
                }
                
                // Add click event
                optionElement.addEventListener('click', () => {
                    this.selectOption(index);
                });
                
                optionsContainer.appendChild(optionElement);
            });
        }
        
        // Update progress bar
        const progressBar = document.getElementById('assessment-progress');
        const totalQuestions = questions.length;
        if (progressBar) {
            const progressPercentage = ((this.currentQuestionIndex + 1) / totalQuestions) * 100;
            progressBar.style.width = `${progressPercentage}%`;
        }
        
        // Update question counter
        const currentQuestionElement = document.getElementById('current-question');
        const totalQuestionsElement = document.getElementById('total-questions');
        if (currentQuestionElement && totalQuestionsElement) {
            currentQuestionElement.textContent = this.currentQuestionIndex + 1;
            totalQuestionsElement.textContent = totalQuestions;
        }
        
        // Update button states
        const prevButton = document.getElementById('prev-question-btn');
        if (prevButton) {
            prevButton.disabled = this.currentQuestionIndex === 0;
        }
    }
    
    // Select an option
    selectOption(optionIndex) {
        // Save the response
        this.userResponses[this.currentQuestionIndex] = optionIndex;
        
        // If this is the first question (user type), set the user type
        if (this.currentQuestionIndex === 0) {
            this.userType = optionIndex;
            this.questionModule.userType = optionIndex;
        }
        
        // Update UI to show selected option
        const options = document.querySelectorAll('.option');
        options.forEach((option, index) => {
            if (index === optionIndex) {
                option.classList.add('selected');
            } else {
                option.classList.remove('selected');
            }
        });
        
        // Auto-advance to next question after a short delay
        setTimeout(() => {
            this.nextQuestion();
        }, 500);
    }
    
    // Go to next question
    nextQuestion() {
        const questions = this.questionModule.getQuestions();
        
        // Check if an option is selected for the current question
        if (this.userResponses[this.currentQuestionIndex] === null) {
            alert('Please select an option before continuing.');
            return;
        }
        
        // Check if we're at the last question
        if (this.currentQuestionIndex >= questions.length - 1) {
            this.showResults();
            return;
        }
        
        // Go to next question
        this.currentQuestionIndex++;
        this.displayCurrentQuestion();
    }
    
    // Go to previous question
    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayCurrentQuestion();
        }
    }
    
    // Show results
    async showResults() {
        // Show loading state
        document.getElementById('question-card').style.display = 'none';
        document.getElementById('results-card').style.display = 'block';
        document.getElementById('results-container').innerHTML = '<div class="loading">Analyzing your responses...</div>';
        
        try {
            // Generate recommendations
            const response = await this.apiModule.client.request(
                this.apiModule.endpoints.GENERATE_RECOMMENDATION,
                'POST',
                {
                    userType: this.userType,
                    responses: this.userResponses
                }
            );
            
            if (response.success) {
                this.recommendations = response.data.recommendations;
                this.displayRecommendations();
            } else {
                throw new Error(response.error || 'Failed to generate recommendations');
            }
        } catch (error) {
            console.error('Error generating recommendations:', error);
            document.getElementById('results-container').innerHTML = `
                <div class="error-message">
                    <h3>Oops! Something went wrong</h3>
                    <p>We encountered an error while generating your recommendations. Please try again.</p>
                    <button class="text-button" onclick="app.restartAssessment()">Restart Assessment</button>
                </div>
            `;
        }
    }
    
    // Display recommendations
    displayRecommendations() {
        const resultsContainer = document.getElementById('results-container');
        if (!resultsContainer) return;
        
        // Clear container
        resultsContainer.innerHTML = '';
        
        // Add recommendations
        this.recommendations.forEach(recommendation => {
            const resultCard = document.createElement('div');
            resultCard.className = 'result-card';
            
            resultCard.innerHTML = `
                <div class="result-header">
                    <h3 class="result-title">${recommendation.title}</h3>
                    <div class="match-percentage">${recommendation.match}% Match</div>
                </div>
                <p class="result-description">${recommendation.description}</p>
                <ul class="result-features">
                    ${recommendation.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <button class="cta-button view-plan-btn" data-id="${recommendation.id}">View Detailed Plan</button>
            `;
            
            // Add event listener to view plan button
            const viewPlanBtn = resultCard.querySelector('.view-plan-btn');
            viewPlanBtn.addEventListener('click', () => {
                this.viewDetailedPlan(recommendation.id);
            });
            
            resultsContainer.appendChild(resultCard);
        });
    }
    
    // View detailed plan
    async viewDetailedPlan(recommendationId) {
        // Find the recommendation
        const recommendation = this.recommendations.find(rec => rec.id === recommendationId);
        if (!recommendation) {
            console.error('Recommendation not found:', recommendationId);
            return;
        }
        
        // Set current recommendation
        this.currentRecommendation = recommendation;
        
        // Show loading state
        const planModal = document.getElementById('plan-modal');
        planModal.style.display = 'block';
        
        const planTitle = document.getElementById('plan-title');
        const planMatchPercentage = document.getElementById('plan-match-percentage');
        const planContent = document.getElementById('plan-content');
        
        planTitle.textContent = recommendation.title;
        planMatchPercentage.textContent = `${recommendation.match}% Match`;
        planContent.innerHTML = '<div class="loading">Loading detailed plan...</div>';
        
        try {
            // Get detailed plan
            const response = await this.apiModule.client.request(
                this.apiModule.endpoints.GET_DETAILED_PLAN,
                'GET',
                { id: recommendationId }
            );
            
            if (response.success) {
                this.displayDetailedPlan(response.data.plan);
            } else {
                throw new Error(response.error || 'Failed to load detailed plan');
            }
        } catch (error) {
            console.error('Error loading detailed plan:', error);
            planContent.innerHTML = `
                <div class="error-message">
                    <h3>Oops! Something went wrong</h3>
                    <p>We encountered an error while loading the detailed plan. Please try again.</p>
                </div>
            `;
        }
    }
    
    // Display detailed plan
    displayDetailedPlan(plan) {
        const planContent = document.getElementById('plan-content');
        if (!planContent) return;
        
        // Format the plan content
        planContent.innerHTML = `
            <div class="plan-section">
                <h3>Overview</h3>
                <p>${plan.overview}</p>
            </div>
            
            <div class="plan-section">
                <h3>Key Benefits</h3>
                <ul class="benefit-list">
                    ${plan.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                </ul>
            </div>
            
            <div class="plan-section">
                <h3>Implementation Steps</h3>
                <div class="implementation-steps">
                    ${plan.steps.map((step, index) => `
                        <div class="implementation-step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-content">
                                <h4>${step.title}</h4>
                                <p>${step.description}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="plan-section">
                <h3>Resource Requirements</h3>
                <div class="resource-requirements">
                    <div class="resource">
                        <h4>Time</h4>
                        <p>${plan.resources.time}</p>
                    </div>
                    <div class="resource">
                        <h4>Budget</h4>
                        <p>${plan.resources.budget}</p>
                    </div>
                    <div class="resource">
                        <h4>Skills</h4>
                        <p>${plan.resources.skills}</p>
                    </div>
                </div>
            </div>
            
            <div class="plan-section">
                <h3>Potential Challenges</h3>
                <ul class="challenge-list">
                    ${plan.challenges.map(challenge => `<li>${challenge}</li>`).join('')}
                </ul>
            </div>
        `;
        
        // Add transparency explanation if available
        if (plan.transparencyData) {
            this.displayTransparencyData(plan.transparencyData);
        }
    }
    
    // Display transparency data
    displayTransparencyData(transparencyData) {
        const planContent = document.getElementById('plan-content');
        if (!planContent) return;
        
        // Create transparency section
        const transparencySection = document.createElement('div');
        transparencySection.className = 'plan-section transparency-section';
        
        transparencySection.innerHTML = `
            <h3>How This Recommendation Was Made</h3>
            <p>${transparencyData.explanation}</p>
            
            <div class="factor-breakdown">
                <h4>Factor Breakdown</h4>
                <div class="factors-container">
                    ${transparencyData.factors.map(factor => `
                        <div class="factor">
                            <div class="factor-name">${factor.name}</div>
                            <div class="factor-bar-container">
                                <div class="factor-bar" style="width: ${factor.weight}%"></div>
                            </div>
                            <div class="factor-percentage">${factor.weight}%</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="confidence-indicator">
                <h4>Recommendation Confidence</h4>
                <div class="confidence-meter">
                    <div class="confidence-level" style="width: ${transparencyData.confidence}%"></div>
                </div>
                <div class="confidence-label">${this.getConfidenceLabel(transparencyData.confidence)}</div>
            </div>
        `;
        
        // Append to plan content
        planContent.appendChild(transparencySection);
    }
    
    // Get confidence label based on percentage
    getConfidenceLabel(confidence) {
        if (confidence >= 90) {
            return 'Very High Confidence';
        } else if (confidence >= 75) {
            return 'High Confidence';
        } else if (confidence >= 60) {
            return 'Moderate Confidence';
        } else if (confidence >= 40) {
            return 'Low Confidence';
        } else {
            return 'Very Low Confidence';
        }
    }
    
    // Save results
    saveResults() {
        // In a real application, this would save to local storage or a user account
        alert('Results saved successfully!');
    }
    
    // Restart assessment
    restartAssessment() {
        // Reset state
        this.currentQuestionIndex = 0;
        this.userResponses = [];
        this.recommendations = [];
        this.currentRecommendation = null;
        this.userType = null;
        
        // Reset question module
        this.questionModule.initializeResponses();
        this.questionModule.userType = null;
        
        // Reset UI
        const modal = document.getElementById('assessment-modal');
        if (modal) {
            // Show welcome card, hide others
            document.getElementById('welcome-card').style.display = 'block';
            document.getElementById('question-card').style.display = 'none';
            document.getElementById('results-card').style.display = 'none';
        }
    }
    
    // Open payment modal
    openPaymentModal() {
        const paymentModal = document.getElementById('payment-modal');
        if (paymentModal) {
            paymentModal.style.display = 'block';
        }
    }
    
    // Close payment modal
    closePaymentModal() {
        const paymentModal = document.getElementById('payment-modal');
        if (paymentModal) {
            paymentModal.style.display = 'none';
        }
    }
    
    // Process payment
    processPayment() {
        // In a real application, this would process the payment
        alert('Payment processed successfully! You now have access to premium features.');
        this.closePaymentModal();
    }
    
    // Change testimonial
    changeTestimonial(direction) {
        const testimonials = document.querySelectorAll('.testimonial-card');
        const dots = document.querySelectorAll('.slider-dots .dot');
        
        // Hide current testimonial
        testimonials[this.currentTestimonial].style.display = 'none';
        dots[this.currentTestimonial].classList.remove('active');
        
        // Calculate new index
        if (direction === 'prev') {
            this.currentTestimonial = (this.currentTestimonial - 1 + this.totalTestimonials) % this.totalTestimonials;
        } else if (direction === 'next') {
            this.currentTestimonial = (this.currentTestimonial + 1) % this.totalTestimonials;
        } else if (typeof direction === 'number') {
            this.currentTestimonial = direction;
        }
        
        // Show new testimonial
        testimonials[this.currentTestimonial].style.display = 'block';
        dots[this.currentTestimonial].classList.add('active');
    }
}
