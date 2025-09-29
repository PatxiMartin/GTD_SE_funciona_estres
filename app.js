// Presentation JavaScript
let currentSlideIndex = 1;
const totalSlides = 10;
let isAnimating = false;

// Initialize presentation
document.addEventListener('DOMContentLoaded', function() {
    updateSlideCounter();
    updateProgressBar();
    updateNavigation();
    initializeKeyboardControls();
    
    // Start intro animations
    setTimeout(() => {
        startIntroAnimations();
    }, 500);
});

// Slide Navigation Functions
function nextSlide() {
    if (isAnimating || currentSlideIndex >= totalSlides) return;
    
    isAnimating = true;
    hideCurrentSlide();
    currentSlideIndex++;
    
    setTimeout(() => {
        showCurrentSlide();
        updateSlideCounter();
        updateProgressBar();
        updateNavigation();
        startSlideAnimations();
        isAnimating = false;
    }, 300);
}

function prevSlide() {
    if (isAnimating || currentSlideIndex <= 1) return;
    
    isAnimating = true;
    hideCurrentSlide();
    currentSlideIndex--;
    
    setTimeout(() => {
        showCurrentSlide();
        updateSlideCounter();
        updateProgressBar();
        updateNavigation();
        startSlideAnimations();
        isAnimating = false;
    }, 300);
}

function goToSlide(slideNumber) {
    if (isAnimating || slideNumber < 1 || slideNumber > totalSlides || slideNumber === currentSlideIndex) return;
    
    isAnimating = true;
    hideCurrentSlide();
    currentSlideIndex = slideNumber;
    
    setTimeout(() => {
        showCurrentSlide();
        updateSlideCounter();
        updateProgressBar();
        updateNavigation();
        startSlideAnimations();
        isAnimating = false;
    }, 300);
}

function hideCurrentSlide() {
    const currentSlide = document.querySelector(`[data-slide="${currentSlideIndex}"]`);
    if (currentSlide) {
        currentSlide.classList.remove('active');
    }
}

function showCurrentSlide() {
    const newSlide = document.querySelector(`[data-slide="${currentSlideIndex}"]`);
    if (newSlide) {
        newSlide.classList.add('active');
    }
}

// Update UI Elements
function updateSlideCounter() {
    document.getElementById('currentSlide').textContent = currentSlideIndex;
    document.getElementById('totalSlides').textContent = totalSlides;
}

function updateProgressBar() {
    const progress = (currentSlideIndex / totalSlides) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
}

function updateNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentSlideIndex === 1;
    nextBtn.disabled = currentSlideIndex === totalSlides;
    
    if (currentSlideIndex === totalSlides) {
        nextBtn.textContent = 'Fin';
    } else {
        nextBtn.textContent = 'Siguiente →';
    }
}

// Keyboard Controls
function initializeKeyboardControls() {
    document.addEventListener('keydown', function(event) {
        if (isAnimating) return;
        
        switch(event.key) {
            case 'ArrowRight':
            case ' ':
                event.preventDefault();
                nextSlide();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                prevSlide();
                break;
            case 'Home':
                event.preventDefault();
                goToSlide(1);
                break;
            case 'End':
                event.preventDefault();
                goToSlide(totalSlides);
                break;
        }
    });
}

// Slide-specific Animations
function startSlideAnimations() {
    switch(currentSlideIndex) {
        case 1:
            startIntroAnimations();
            break;
        case 2:
            startSpinningTopAnimation();
            break;
        case 3:
            startMetaphorAnimations();
            break;
        case 4:
            startFillingAnimations();
            break;
        case 5:
            startOverflowAnimations();
            break;
        case 6:
            startValveAnimations();
            break;
        case 7:
            startAlertAnimations();
            break;
        case 8:
            startStrategiesAnimations();
            break;
        case 9:
            resetInteractive();
            break;
        case 10:
            startClosingAnimations();
            break;
    }
}

function startIntroAnimations() {
    const introWater = document.getElementById('introWater');
    if (introWater) {
        introWater.style.height = '50%';
    }
}

function startSpinningTopAnimation() {
    const spinningTop = document.querySelector('.spinning-top');
    if (spinningTop) {
        spinningTop.style.animation = 'spin 2s linear infinite';
    }
}

function startMetaphorAnimations() {
    // Glass is already styled, no additional animations needed
}

function startFillingAnimations() {
    const fillingWater = document.getElementById('fillingWater');
    const stressorElements = document.querySelectorAll('.stressor');
    
    if (fillingWater) {
        // Reset and start filling animation
        fillingWater.style.animation = 'none';
        fillingWater.offsetHeight; // Trigger reflow
        fillingWater.style.animation = 'fillWater 4s ease-out forwards';
    }
    
    // Animate stressor elements dropping in
    stressorElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, (index + 1) * 500);
    });
}

function startOverflowAnimations() {
    const overflowWater = document.getElementById('overflowWater');
    const overflowLiquid = document.getElementById('overflowLiquid');
    
    if (overflowWater) {
        overflowWater.style.height = '100%';
    }
    
    setTimeout(() => {
        if (overflowLiquid) {
            overflowLiquid.classList.remove('hidden');
            overflowLiquid.style.animation = 'overflow 1s ease-out forwards';
        }
    }, 500);
    
    // Animate symptoms
    const symptoms = document.querySelectorAll('.symptom');
    symptoms.forEach((symptom, index) => {
        symptom.style.opacity = '0';
        symptom.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            symptom.style.transition = 'all 0.3s ease-out';
            symptom.style.opacity = '1';
            symptom.style.transform = 'scale(1)';
        }, 800 + (index * 200));
    });
}

function startValveAnimations() {
    const valve = document.getElementById('valve');
    const steam = document.getElementById('steam');
    
    if (valve && steam) {
        // Start steam animation after a delay
        setTimeout(() => {
            steam.style.opacity = '1';
            const steamParticles = steam.querySelectorAll('.steam-particle');
            steamParticles.forEach(particle => {
                particle.style.animation = 'steam-rise 2s ease-out infinite';
            });
        }, 1000);
    }
}

function startAlertAnimations() {
    const alertIcon = document.querySelector('.alert-icon');
    const alertTitle = document.querySelector('.alert-title');
    const stopMessage = document.querySelector('.stop-message');
    
    if (alertIcon) {
        alertIcon.style.animation = 'pulse 1.5s ease-in-out infinite';
    }
    
    // Animate elements appearing
    setTimeout(() => {
        if (alertTitle) {
            alertTitle.style.transform = 'scale(1.1)';
            alertTitle.style.transition = 'transform 0.3s ease-out';
        }
    }, 500);
    
    setTimeout(() => {
        if (stopMessage) {
            stopMessage.style.transform = 'scale(1.05)';
            stopMessage.style.transition = 'transform 0.3s ease-out';
        }
    }, 1000);
}

function startStrategiesAnimations() {
    const strategyCards = document.querySelectorAll('.strategy-card');
    
    strategyCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 300 + 300);
    });
}

function startClosingAnimations() {
    const happyFace = document.querySelector('.happy-face');
    const controlledWater = document.querySelector('.controlled-water');
    
    if (controlledWater) {
        controlledWater.style.height = '60%';
    }
    
    if (happyFace) {
        happyFace.style.animation = 'bounce 2s ease-in-out infinite';
    }
}

// Interactive Exercise Functions
function selectOption(button, result, feedback) {
    const options = document.querySelectorAll('.option-btn');
    const optionsContainer = document.getElementById('optionsContainer');
    const feedbackContainer = document.getElementById('feedbackContainer');
    const feedbackMessage = document.getElementById('feedbackMessage');
    const feedbackWater = document.getElementById('feedbackWater');
    const feedbackOverflow = document.getElementById('feedbackOverflow');
    
    // Disable all options
    options.forEach(option => {
        option.disabled = true;
        option.style.opacity = '0.6';
    });
    
    // Style selected option
    if (result === 'controlled') {
        button.classList.add('selected-correct');
        feedbackWater.style.height = '60%';
        feedbackOverflow.classList.add('hidden');
    } else {
        button.classList.add('selected-wrong');
        feedbackWater.style.height = '100%';
        setTimeout(() => {
            feedbackOverflow.classList.remove('hidden');
        }, 500);
    }
    
    // Show feedback
    setTimeout(() => {
        optionsContainer.style.opacity = '0.5';
        feedbackContainer.classList.remove('hidden');
        feedbackMessage.textContent = feedback;
        
        // Add visual feedback class
        if (result === 'controlled') {
            feedbackMessage.style.color = '#22C55E';
            feedbackMessage.style.background = 'var(--color-bg-3)';
        } else {
            feedbackMessage.style.color = '#FF5459';
            feedbackMessage.style.background = 'var(--color-bg-4)';
        }
    }, 1000);
}

function resetInteractive() {
    const options = document.querySelectorAll('.option-btn');
    const optionsContainer = document.getElementById('optionsContainer');
    const feedbackContainer = document.getElementById('feedbackContainer');
    const feedbackWater = document.getElementById('feedbackWater');
    const feedbackOverflow = document.getElementById('feedbackOverflow');
    
    // Reset options
    options.forEach(option => {
        option.disabled = false;
        option.style.opacity = '1';
        option.classList.remove('selected-correct', 'selected-wrong');
    });
    
    // Hide feedback
    feedbackContainer.classList.add('hidden');
    optionsContainer.style.opacity = '1';
    
    // Reset glass
    feedbackWater.style.height = '0%';
    feedbackOverflow.classList.add('hidden');
}

// Water Level Animation Helpers
function animateWaterLevel(element, targetHeight, duration = 1000) {
    if (!element) return;
    
    element.style.transition = `height ${duration}ms ease-out`;
    element.style.height = targetHeight;
}

// Utility Functions
function addDelayedAnimation(element, animationClass, delay) {
    setTimeout(() => {
        if (element) {
            element.classList.add(animationClass);
        }
    }, delay);
}

function resetAllAnimations() {
    // Reset water levels
    const waterElements = document.querySelectorAll('.water-level');
    waterElements.forEach(element => {
        element.style.animation = 'none';
        element.style.height = '0%';
    });
    
    // Reset overflow effects
    const overflowElements = document.querySelectorAll('.overflow-liquid');
    overflowElements.forEach(element => {
        element.classList.add('hidden');
        element.style.animation = 'none';
    });
    
    // Reset stressor elements
    const stressorElements = document.querySelectorAll('.stressor');
    stressorElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(-20px)';
    });
    
    // Reset strategy cards
    const strategyCards = document.querySelectorAll('.strategy-card');
    strategyCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
    });
}

// Touch/Swipe Support for Mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistance = touchEndX - touchStartX;
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
            // Swipe right - go to previous slide
            prevSlide();
        } else {
            // Swipe left - go to next slide
            nextSlide();
        }
    }
}

// Prevent context menu on long press for better mobile experience
document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
});

// Auto-resize handling
window.addEventListener('resize', function() {
    // Recalculate any dynamic sizes if needed
    updateProgressBar();
});

// Accessibility improvements
document.addEventListener('focus', function(event) {
    if (event.target.classList.contains('nav-btn') || event.target.classList.contains('option-btn')) {
        event.target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});

// Performance optimization - Preload animations
function preloadAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        .preload * {
            animation-duration: 0s !important;
            animation-delay: 0s !important;
            transition-duration: 0s !important;
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.head.removeChild(style);
    }, 100);
}

// Initialize preloading
preloadAnimations();

// Export functions for debugging (if needed)
window.presentationAPI = {
    nextSlide,
    prevSlide,
    goToSlide,
    getCurrentSlide: () => currentSlideIndex,
    getTotalSlides: () => totalSlides,
    resetInteractive,
    selectOption
};