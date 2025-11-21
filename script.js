// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        <script src="js/script.js"></script>

    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for anchor links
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

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.problem-card, .feature-card, .impact-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Demo Page Functionality
if (window.location.pathname.includes('demo.html')) {
    // Sample fraud data for demo
    const sampleFraudData = {
        duplicates: 12,
        inflation: 8,
        ghostSuppliers: 5,
        quantityManipulation: 7,
        kickbacks: 3,
        totalTransactions: 1247,
        riskScore: 0.28
    };

    function updateFraudMetrics() {
        document.getElementById('total-transactions').textContent = 
            sampleFraudData.totalTransactions.toLocaleString();
        document.getElementById('duplicate-count').textContent = sampleFraudData.duplicates;
        document.getElementById('inflation-count').textContent = sampleFraudData.inflation;
        document.getElementById('ghost-count').textContent = sampleFraudData.ghostSuppliers;
        document.getElementById('quantity-count').textContent = sampleFraudData.quantityManipulation;
        document.getElementById('kickback-count').textContent = sampleFraudData.kickbacks;
        document.getElementById('risk-score').textContent = (sampleFraudData.riskScore * 100).toFixed(1) + '%';
        
        // Update risk meter
        const riskMeter = document.getElementById('risk-meter');
        if (riskMeter) {
            riskMeter.style.width = (sampleFraudData.riskScore * 100) + '%';
            riskMeter.className = sampleFraudData.riskScore > 0.3 ? 'high-risk' : 
                                sampleFraudData.riskScore > 0.15 ? 'medium-risk' : 'low-risk';
        }
    }

    // Simulate real-time updates
    function simulateRealTimeUpdate() {
        setInterval(() => {
            // Random small fluctuations for demo
            sampleFraudData.duplicates += Math.random() > 0.7 ? 1 : 0;
            sampleFraudData.totalTransactions += Math.floor(Math.random() * 10);
            sampleFraudData.riskScore = Math.min(1, sampleFraudData.riskScore + (Math.random() - 0.5) * 0.02);
            
            updateFraudMetrics();
        }, 5000);
    }

    // Initialize demo when page loads
    document.addEventListener('DOMContentLoaded', () => {
        updateFraudMetrics();
        simulateRealTimeUpdate();
        
        // File upload simulation
        const uploadBtn = document.getElementById('upload-btn');
        const fileInput = document.getElementById('file-input');
        
        if (uploadBtn && fileInput) {
            uploadBtn.addEventListener('click', () => {
                fileInput.click();
            });
            
            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    alert('Data uploaded successfully! Processing fraud detection...');
                    // Simulate processing delay
                    setTimeout(() => {
                        alert('Analysis complete! Check the updated fraud metrics.');
                        // Update with "new" data
                        sampleFraudData.duplicates += 2;
                        sampleFraudData.inflation += 1;
                        updateFraudMetrics();
                    }, 2000);
                }
            });
        }
    });
}

// Contact Form Handling
if (window.location.pathname.includes('contact.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        const contactForm = document.getElementById('contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(contactForm);
                const name = formData.get('name');
                const email = formData.get('email');
                const message = formData.get('message');
                
                // Simple validation
                if (!name || !email || !message) {
                    alert('Please fill in all fields.');
                    return;
                }
                
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('Thank you for your message! We will get back to you soon.');
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            });
        }
    });
}

// Features Page Interactive Demo
if (window.location.pathname.includes('features.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        const featureCards = document.querySelectorAll('.feature-card');
        
        featureCards.forEach(card => {
            card.addEventListener('click', () => {
                // Remove active class from all cards
                featureCards.forEach(c => c.classList.remove('active'));
                // Add active class to clicked card
                card.classList.add('active');
                
                // Show detailed explanation
                const featureType = card.querySelector('h3').textContent.toLowerCase();
                showFeatureDetails(featureType);
            });
        });
        
        function showFeatureDetails(featureType) {
            const details = {
                'duplicate invoices': {
                    title: 'Duplicate Invoice Detection',
                    description: 'Advanced pattern matching identifies identical or similar invoices across multiple criteria including invoice numbers, amounts, dates, and supplier information.',
                    techniques: ['Exact matching algorithms', 'Fuzzy logic comparison', 'Temporal pattern analysis', 'Supplier behavior profiling']
                },
                'invoice inflation': {
                    title: 'Invoice Inflation Detection',
                    description: 'Statistical analysis and machine learning identify price manipulation by comparing current invoices against historical pricing data and market benchmarks.',
                    techniques: ['Price deviation analysis', 'Historical comparison', 'Market benchmarking', 'Statistical outlier detection']
                },
                'ghost suppliers': {
                    title: 'Ghost Supplier Identification',
                    description: 'Comprehensive supplier verification and transaction pattern analysis to uncover fake vendors, shell companies, and suspicious supplier entities.',
                    techniques: ['Address validation', 'Registration date analysis', 'Transaction pattern analysis', 'Network relationship mapping']
                },
                'quantity manipulation': {
                    title: 'Quantity Manipulation Detection',
                    description: 'Anomaly detection algorithms identify unusual quantity patterns that deviate from normal purchasing behavior and historical trends.',
                    techniques: ['Quantity deviation analysis', 'Statistical outlier detection', 'Seasonal pattern recognition', 'Supplier-specific benchmarking']
                },
                'kickback schemes': {
                    title: 'Kickback Scheme Detection',
                    description: 'Network analysis and relationship mapping uncover collusion patterns between employees and suppliers indicating potential kickback arrangements.',
                    techniques: ['Social network analysis', 'Transaction pattern mapping', 'Relationship strength calculation', 'Behavioral anomaly detection']
                },
                'real-time monitoring': {
                    title: 'Real-time Fraud Monitoring',
                    description: 'Continuous monitoring system with instant alerts for suspicious activities, enabling proactive fraud prevention rather than reactive detection.',
                    techniques: ['Real-time data processing', 'Instant alert system', 'Automated reporting', 'Dashboard visualization']
                }
            };
            
            const feature = details[featureType];
            if (feature) {
                const detailSection = document.getElementById('feature-details');
                if (detailSection) {
                    detailSection.innerHTML = `
                        <h3>${feature.title}</h3>
                        <p>${feature.description}</p>
                        <h4>Detection Techniques:</h4>
                        <ul>
                            ${feature.techniques.map(tech => `<li>${tech}</li>`).join('')}
                        </ul>
                    `;
                    detailSection.style.display = 'block';
                }
            }
        }
    });
}