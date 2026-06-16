/* ==========================================================================
   PULSE FITNESS & PERFORMANCE - MODERN JS LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ----------------------------------------------------
       1. NAVIGATION SCROLL EFFECT & ACTIVE LINK TRACKER
       ---------------------------------------------------- */
    const header = document.getElementById('site-header');
    
    // Add scroll class to header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer to highlight active navigation link based on section scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Matches the viewport section overlap
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    /* ----------------------------------------------------
       2. MOBILE HAMBURGER MENU TOGGLE
       ---------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });


    /* ----------------------------------------------------
       3. WEEKLY CLASS TIMETABLE FILTERING
       ---------------------------------------------------- */
    // Database of mock classes
    const classesData = [
        // Monday
        { name: 'Power Lifting Clinic', time: '08:00 AM - 09:30 AM', category: 'strength', categoryName: 'Strength & Power', trainer: 'Alex Carter', avatar: 'assets/trainer-1.png', days: ['monday', 'wednesday', 'friday'] },
        { name: 'HIIT Metcon Circuit', time: '10:00 AM - 11:00 AM', category: 'hiit', categoryName: 'HIIT / Cardio', trainer: 'Alex Carter', avatar: 'assets/trainer-1.png', days: ['monday', 'tuesday', 'thursday'] },
        { name: 'Vinyasa Yoga Flow', time: '04:00 PM - 05:00 PM', category: 'yoga', categoryName: 'Yoga & Mind', trainer: 'Sarah Jenkins', avatar: 'assets/trainer-2.png', days: ['monday', 'wednesday', 'friday'] },
        { name: 'Cardio Shred Blast', time: '06:30 PM - 07:30 PM', category: 'cardio', categoryName: 'Cardio Blast', trainer: 'Sarah Jenkins', avatar: 'assets/trainer-2.png', days: ['monday', 'thursday', 'saturday'] },
        { name: 'Strength & Core', time: '07:30 PM - 09:00 PM', category: 'strength', categoryName: 'Strength & Power', trainer: 'Alex Carter', avatar: 'assets/trainer-1.png', days: ['monday', 'wednesday', 'friday'] },

        // Tuesday
        { name: 'Pilates Core & Alignment', time: '09:00 AM - 10:00 AM', category: 'yoga', categoryName: 'Yoga & Mind', trainer: 'Sarah Jenkins', avatar: 'assets/trainer-2.png', days: ['tuesday', 'thursday', 'sunday'] },
        { name: 'Endurance Fat Burner', time: '11:00 AM - 12:00 PM', category: 'cardio', categoryName: 'Cardio Blast', trainer: 'Alex Carter', avatar: 'assets/trainer-1.png', days: ['tuesday', 'friday', 'sunday'] },
        { name: 'Olympic Weightlifting', time: '05:30 PM - 07:00 PM', category: 'strength', categoryName: 'Strength & Power', trainer: 'Alex Carter', avatar: 'assets/trainer-1.png', days: ['tuesday', 'thursday'] },

        // Saturday & Sunday
        { name: 'Weekend Warrior HIIT', time: '09:00 AM - 10:30 AM', category: 'hiit', categoryName: 'HIIT / Cardio', trainer: 'Alex Carter', avatar: 'assets/trainer-1.png', days: ['saturday'] },
        { name: 'Yin Yoga & Sound Bath', time: '04:00 PM - 05:30 PM', category: 'yoga', categoryName: 'Yoga & Mind', trainer: 'Sarah Jenkins', avatar: 'assets/trainer-2.png', days: ['saturday'] },
        { name: 'Mobility Recovery Flow', time: '10:00 AM - 11:30 AM', category: 'yoga', categoryName: 'Yoga & Mind', trainer: 'Sarah Jenkins', avatar: 'assets/trainer-2.png', days: ['sunday'] },
        { name: 'Recovery Sauna Stretch', time: '04:00 PM - 05:00 PM', category: 'yoga', categoryName: 'Yoga & Mind', trainer: 'Sarah Jenkins', avatar: 'assets/trainer-2.png', days: ['sunday'] }
    ];

    const dayTabs = document.querySelectorAll('.day-tab');
    const scheduleGrid = document.getElementById('schedule-grid-container');

    // Function to render classes for a specific day
    function renderSchedule(day) {
        // Filter classes that contain the selected day
        const filteredClasses = classesData.filter(cls => cls.days.includes(day));
        
        // Clear current grid
        scheduleGrid.style.opacity = '0';
        
        setTimeout(() => {
            scheduleGrid.innerHTML = '';
            
            if (filteredClasses.length === 0) {
                scheduleGrid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                        <i class="fa-solid fa-calendar-xmark" style="font-size: 3rem; margin-bottom: 16px; color: var(--border-color);"></i>
                        <p>No active classes scheduled for this day. Free gym floor access only.</p>
                    </div>
                `;
            } else {
                filteredClasses.forEach(cls => {
                    const card = document.createElement('div');
                    card.className = 'class-card';
                    card.innerHTML = `
                        <div>
                            <span class="class-time"><i class="fa-regular fa-clock"></i> ${cls.time}</span>
                            <h3 class="class-name">${cls.name}</h3>
                            <span class="class-category category-${cls.category}">${cls.categoryName}</span>
                        </div>
                        <div class="class-trainer">
                            <img src="${cls.avatar}" alt="${cls.trainer}" class="trainer-avatar">
                            <span>Coach ${cls.trainer}</span>
                        </div>
                    `;
                    scheduleGrid.appendChild(card);
                });
            }
            
            scheduleGrid.style.opacity = '1';
        }, 250);
    }

    // Set up tab click listeners
    dayTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            dayTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const selectedDay = tab.getAttribute('data-day');
            renderSchedule(selectedDay);
        });
    });

    // Initial render for Monday
    renderSchedule('monday');


    /* ----------------------------------------------------
       4. INTERACTIVE BMI CALCULATOR WIDGET
       ---------------------------------------------------- */
    const unitMetricBtn = document.getElementById('unit-metric');
    const unitImperialBtn = document.getElementById('unit-imperial');
    const metricInputs = document.getElementById('metric-inputs');
    const imperialInputs = document.getElementById('imperial-inputs');
    const bmiForm = document.getElementById('bmi-form');
    const resultPanel = document.getElementById('bmi-result-panel');
    
    // Inputs metric
    const weightMetric = document.getElementById('weight-metric');
    const heightMetric = document.getElementById('height-metric');
    
    // Inputs imperial
    const weightImperial = document.getElementById('weight-imperial');
    const heightFeet = document.getElementById('height-feet');
    const heightInches = document.getElementById('height-inches');
    
    // Results DOM
    const resultBmiVal = document.getElementById('result-bmi-val');
    const resultClass = document.getElementById('result-class');
    const resultDesc = document.getElementById('result-desc');
    const gaugePointer = document.getElementById('gauge-pointer');
    const recalculateBtn = document.getElementById('btn-recalculate');

    let currentUnit = 'metric'; // Default

    // Unit toggle handlers
    unitMetricBtn.addEventListener('click', () => {
        currentUnit = 'metric';
        unitMetricBtn.classList.add('active');
        unitImperialBtn.classList.remove('active');
        metricInputs.classList.remove('hidden');
        imperialInputs.classList.add('hidden');
        
        // Toggle required attributes
        weightMetric.setAttribute('required', '');
        heightMetric.setAttribute('required', '');
        weightImperial.removeAttribute('required');
        heightFeet.removeAttribute('required');
        heightInches.removeAttribute('required');
    });

    unitImperialBtn.addEventListener('click', () => {
        currentUnit = 'imperial';
        unitImperialBtn.classList.add('active');
        unitMetricBtn.classList.remove('active');
        imperialInputs.classList.remove('hidden');
        metricInputs.classList.add('hidden');
        
        // Toggle required attributes
        weightImperial.setAttribute('required', '');
        heightFeet.setAttribute('required', '');
        heightInches.setAttribute('required', '');
        weightMetric.removeAttribute('required');
        heightMetric.removeAttribute('required');
    });

    // Calculate Form Submit
    bmiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let bmi = 0;
        
        if (currentUnit === 'metric') {
            const weight = parseFloat(weightMetric.value);
            const height = parseFloat(heightMetric.value) / 100; // to meters
            
            if (weight > 0 && height > 0) {
                bmi = weight / (height * height);
            }
        } else {
            const weight = parseFloat(weightImperial.value);
            const feet = parseFloat(heightFeet.value) || 0;
            const inches = parseFloat(heightInches.value) || 0;
            const totalInches = (feet * 12) + inches;
            
            if (weight > 0 && totalInches > 0) {
                bmi = (weight / (totalInches * totalInches)) * 703;
            }
        }
        
        if (bmi > 0) {
            displayBmiResults(bmi);
        }
    });

    // Display Result Calculations and Gauge Placement
    function displayBmiResults(bmi) {
        const roundedBmi = bmi.toFixed(1);
        resultBmiVal.textContent = roundedBmi;
        
        let classification = '';
        let descText = '';
        let classColorClass = '';
        
        if (bmi < 18.5) {
            classification = 'Underweight';
            descText = 'You have a lower body mass than average. We suggest focusing on our "Basic Core" or "Elite Power" membership to join our Strength Programs, and consuming extra nutritious calories.';
            classColorClass = 'underweight';
        } else if (bmi >= 18.5 && bmi < 25) {
            classification = 'Healthy Weight';
            descText = 'Perfect score! You are in the optimal healthy weight zone. Keep up your active lifestyle and maintain your fitness index through our dynamic conditioning and endurance classes.';
            classColorClass = 'healthy';
        } else if (bmi >= 25 && bmi < 30) {
            classification = 'Overweight';
            descText = 'You are slightly above optimal weight. We recommend our "Elite Power" plans to get full access to HIIT Metcon circuits and nutrition guides to lean out efficiently.';
            classColorClass = 'overweight';
        } else {
            classification = 'Obese';
            descText = 'Your BMI indicates a high body fat level. Consider prioritizing a cardio and diet routine. Our "VIP Athlete" option offers custom personal coaching and meal plans tailored to trigger your fat loss.';
            classColorClass = 'obese';
        }
        
        resultClass.textContent = classification;
        resultClass.className = classColorClass; // Apply colors
        resultDesc.textContent = descText;
        
        // Map pointer position on the gradient gauge (BMI range: 15 to 40)
        let percent = ((bmi - 15) / (40 - 15)) * 100;
        if (percent < 0) percent = 0;
        if (percent > 100) percent = 100;
        
        gaugePointer.style.left = `${percent}%`;
        
        // Show panel
        resultPanel.classList.remove('hidden');
    }

    // Reset Calculator button
    recalculateBtn.addEventListener('click', () => {
        resultPanel.classList.add('hidden');
        bmiForm.reset();
    });


    /* ----------------------------------------------------
       5. MEMBERSHIP PLANS MONTHLY/ANNUAL TOGGLE
       ---------------------------------------------------- */
    const pricingSwitch = document.getElementById('pricing-toggle-switch');
    const labelMonthly = document.getElementById('label-monthly');
    const labelYearly = document.getElementById('label-yearly');
    const priceNumbers = document.querySelectorAll('.price-num');

    // Toggle active state
    labelMonthly.classList.add('active'); // Default

    pricingSwitch.addEventListener('click', () => {
        const isAnnual = pricingSwitch.classList.toggle('annual');
        
        if (isAnnual) {
            labelYearly.classList.add('active');
            labelMonthly.classList.remove('active');
        } else {
            labelMonthly.classList.add('active');
            labelYearly.classList.remove('active');
        }

        // Animate price shifts
        priceNumbers.forEach(price => {
            const monthlyVal = price.getAttribute('data-monthly');
            const yearlyVal = price.getAttribute('data-yearly');
            
            // Fade out, update number, fade in
            price.style.opacity = '0';
            price.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                price.textContent = isAnnual ? yearlyVal : monthlyVal;
                price.style.opacity = '1';
                price.style.transform = 'translateY(0)';
            }, 150);
        });
    });


    /* ----------------------------------------------------
       6. AUTOMATED TESTIMONIALS SLIDER
       ---------------------------------------------------- */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let index = currentSlide + 1;
        if (index >= slides.length) index = 0;
        showSlide(index);
    }

    function prevSlide() {
        let index = currentSlide - 1;
        if (index < 0) index = slides.length - 1;
        showSlide(index);
    }

    // Set auto slider interval
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 6000); // changes every 6s
    }

    function resetSlideShow() {
        clearInterval(slideInterval);
        startSlideShow();
    }

    // Button controls click events
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetSlideShow();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetSlideShow();
    });

    // Dot indicators click events
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-slide'));
            showSlide(index);
            resetSlideShow();
        });
    });

    // Start auto slider
    startSlideShow();


    /* ----------------------------------------------------
       7. CONTACT FORM BOOKING INTERACTION
       ---------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const successBox = document.getElementById('form-success-box');
    const successName = document.getElementById('success-user-name');
    const successEmail = document.getElementById('success-user-email');
    const resetFormBtn = document.getElementById('btn-reset-form');

    // Autoselect plan on clicking "Join" buttons in pricing cards
    const pricingJoinBtns = document.querySelectorAll('.btn-join');
    const contactPlanSelect = document.getElementById('contact-interest');

    pricingJoinBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const planName = btn.getAttribute('data-plan');
            if (planName && contactPlanSelect) {
                contactPlanSelect.value = planName;
            }
        });
    });

    // Form submit listener
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('contact-name').value.trim();
        const emailVal = document.getElementById('contact-email').value.trim();
        
        if (nameVal && emailVal) {
            // Populate details in success box
            successName.textContent = nameVal;
            successEmail.textContent = emailVal;
            
            // Fade form and show success message
            contactForm.style.opacity = '0';
            setTimeout(() => {
                contactForm.classList.add('hidden');
                successBox.classList.remove('hidden');
                successBox.style.opacity = '1';
            }, 300);
        }
    });

    // Form reset/re-register handler
    resetFormBtn.addEventListener('click', () => {
        successBox.classList.add('hidden');
        contactForm.reset();
        contactForm.classList.remove('hidden');
        contactForm.style.opacity = '1';
    });

});
