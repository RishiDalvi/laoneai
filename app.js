// Laone Platform JavaScript - Bug Fixed Version
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Laone Platform Loading...');
    
    // Initialize Feather Icons
    if (typeof feather !== 'undefined') {
        feather.replace();
        console.log('✅ Feather icons initialized');
    }

    // Initialize app immediately after DOM is loaded
    initializeApp();
});

function initializeApp() {
    console.log('🔧 Initializing Laone Platform...');
    
    // DOM Elements - More robust selection
    const navToggle = document.querySelector('#navToggle');
    const navMenu = document.querySelector('#navMenu');
    const loginBtn = document.querySelector('#loginBtn');
    const startJourneyBtn = document.querySelector('#startJourneyBtn');
    const partnerBtn = document.querySelector('#partnerBtn');
    const roadmapBtns = document.querySelectorAll('.roadmap-btn');
    
    // Modal Elements
    const loginModal = document.querySelector('#loginModal');
    const registerModal = document.querySelector('#registerModal');
    const closeLogin = document.querySelector('#closeLogin');
    const closeRegister = document.querySelector('#closeRegister');
    const showRegister = document.querySelector('#showRegister');
    const showLogin = document.querySelector('#showLogin');
    
    // Form Elements
    const contactForm = document.querySelector('#contactForm');
    const loginForm = document.querySelector('#loginForm');
    const registerForm = document.querySelector('#registerForm');
    
    // Tab Elements
    const tabBtns = document.querySelectorAll('.tab-btn');

    console.log('📊 Element Check:', {
        loginBtn: !!loginBtn,
        startJourneyBtn: !!startJourneyBtn,
        partnerBtn: !!partnerBtn,
        loginModal: !!loginModal,
        registerModal: !!registerModal,
        roadmapBtns: roadmapBtns.length,
        contactForm: !!contactForm
    });

    // Modal Functions
    function openModal(modal) {
        if (!modal) {
            console.error('❌ Modal not found');
            return;
        }
        
        console.log('🎭 Opening modal:', modal.id);
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Ensure modal is visible
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }

    function closeModal(modal) {
        if (!modal) return;
        
        console.log('🚪 Closing modal:', modal.id);
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 200);
    }

    // Enhanced Navigation Scrolling - Fixed
    function setupNavigation() {
        console.log('🧭 Setting up navigation...');
        
        // Handle all navigation links
        document.addEventListener('click', function(e) {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;
            
            e.preventDefault();
            const href = link.getAttribute('href');
            const targetId = href.substring(1);
            const target = document.getElementById(targetId);
            
            console.log('🎯 Navigation click:', href, '→', !!target);
            
            if (target) {
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 80;
                const targetPosition = target.offsetTop - navbarHeight - 20;
                
                console.log('📍 Scrolling to:', targetPosition);
                
                window.scrollTo({
                    top: Math.max(0, targetPosition),
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && window.innerWidth <= 768) {
                    navMenu.style.display = 'none';
                }
            }
        });
    }

    // Setup Login System - Fixed
    function setupLoginSystem() {
        console.log('🔐 Setting up login system...');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('🔑 Login button clicked');
                if (loginModal) {
                    openModal(loginModal);
                } else {
                    console.error('❌ Login modal not found');
                }
            });
            console.log('✅ Login button event attached');
        }

        if (closeLogin) {
            closeLogin.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeModal(loginModal);
            });
        }

        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('📝 Login form submitted');
                
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                const activeTab = this.closest('.modal-body').querySelector('.tab-btn.active');
                const userType = activeTab ? activeTab.getAttribute('data-tab') : 'fresher';
                
                submitBtn.textContent = 'Signing in...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    closeModal(loginModal);
                    showNotification(`Welcome back to Laone! Your ${userType} dashboard is ready.`, 'success');
                    
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            });
        }
    }

    // Setup Registration System - Fixed
    function setupRegistrationSystem() {
        console.log('📝 Setting up registration system...');
        
        if (startJourneyBtn) {
            startJourneyBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('🚀 Start Journey button clicked');
                
                if (registerModal) {
                    openModal(registerModal);
                    // Set fresher tab active after modal opens
                    setTimeout(() => {
                        const fresherTab = registerModal.querySelector('[data-tab="fresher"]');
                        if (fresherTab && !fresherTab.classList.contains('active')) {
                            fresherTab.click();
                        }
                    }, 100);
                } else {
                    console.error('❌ Register modal not found');
                }
            });
            console.log('✅ Start Journey button event attached');
        }

        if (partnerBtn) {
            partnerBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('🤝 Partner button clicked');
                
                if (registerModal) {
                    openModal(registerModal);
                    // Set company tab active after modal opens
                    setTimeout(() => {
                        const companyTab = registerModal.querySelector('[data-tab="company"]');
                        if (companyTab && !companyTab.classList.contains('active')) {
                            companyTab.click();
                        }
                    }, 100);
                } else {
                    console.error('❌ Register modal not found');
                }
            });
            console.log('✅ Partner button event attached');
        }

        if (closeRegister) {
            closeRegister.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeModal(registerModal);
            });
        }

        if (showRegister) {
            showRegister.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('🔄 Switching to register modal');
                closeModal(loginModal);
                setTimeout(() => openModal(registerModal), 300);
            });
        }

        if (showLogin) {
            showLogin.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('🔄 Switching to login modal');
                closeModal(registerModal);
                setTimeout(() => openModal(loginModal), 300);
            });
        }

        if (registerForm) {
            registerForm.addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('📝 Register form submitted');
                
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                const activeTab = this.closest('.modal-body').querySelector('.tab-btn.active');
                const userType = activeTab ? activeTab.getAttribute('data-tab') : 'fresher';
                
                submitBtn.textContent = 'Creating account...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    closeModal(registerModal);
                    showNotification(`Welcome to Laone! Your ${userType} account has been created successfully.`, 'success');
                    
                    if (userType === 'fresher') {
                        setTimeout(() => {
                            const roadmapsSection = document.getElementById('roadmaps');
                            if (roadmapsSection) {
                                roadmapsSection.scrollIntoView({ behavior: 'smooth' });
                            }
                        }, 2000);
                    }
                    
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            });
        }
    }

    // Setup Roadmap System - Fixed
    function setupRoadmapSystem() {
        console.log('🗺️ Setting up roadmap system...');
        console.log('📋 Found roadmap buttons:', roadmapBtns.length);
        
        roadmapBtns.forEach((btn, index) => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log(`🎯 Roadmap button ${index + 1} clicked`);
                
                const card = this.closest('.roadmap-card');
                if (!card) {
                    console.error('❌ Could not find roadmap card');
                    return;
                }
                
                const title = card.querySelector('h3')?.textContent?.trim() || 'Unknown Role';
                const salary = card.querySelector('.salary-range')?.textContent?.trim() || 'Salary TBD';
                
                console.log('📊 Opening roadmap for:', title);
                showRoadmapDetails(title, salary);
            });
        });
        
        console.log('✅ Roadmap system initialized');
    }

    // Enhanced Roadmap Details Modal - Fixed
    function showRoadmapDetails(title, salary) {
        console.log('🔍 Showing roadmap details for:', title);
        
        const roadmapData = {
            'AI/ML Engineer': {
                months: [
                    'Month 1-2: Python Fundamentals & Data Structures',
                    'Month 3: NumPy, Pandas & Data Analysis', 
                    'Month 4-5: Machine Learning Algorithms',
                    'Month 6: Deep Learning & Neural Networks',
                    'Month 7: Computer Vision & NLP',
                    'Month 8: MLOps & Deployment + Job Preparation'
                ],
                projects: ['Recommendation System', 'Image Classification App', 'Chatbot with NLP', 'End-to-end ML Pipeline'],
                companies: ['TCS', 'Infosys', 'Microsoft', 'Google India']
            },
            'Full Stack Developer': {
                months: [
                    'Month 1-2: HTML, CSS, JavaScript Fundamentals',
                    'Month 3: React.js & Frontend Development', 
                    'Month 4: Node.js & Backend Development',
                    'Month 5: Database Design & MongoDB',
                    'Month 6-7: Full Stack Project Development',
                    'Month 8: Deployment, Testing & Job Preparation'
                ],
                projects: ['E-commerce Website', 'Social Media App', 'Task Management Tool', 'Real-time Chat Application'],
                companies: ['Flipkart', 'Razorpay', 'PhonePe', 'Tech Mahindra']
            },
            'Data Analyst': {
                months: [
                    'Month 1: Excel Advanced & Data Fundamentals',
                    'Month 2-3: SQL & Database Querying',
                    'Month 4: Python for Data Analysis', 
                    'Month 5-6: Power BI & Data Visualization',
                    'Month 7: Statistical Analysis & Business Intelligence',
                    'Month 8: Capstone Project & Job Preparation'
                ],
                projects: ['Sales Dashboard', 'Customer Segmentation', 'Market Analysis Report', 'Financial Data Analysis'],
                companies: ['Accenture', 'HCLTech', 'Wipro', 'TCS']
            },
            'Cloud/DevOps Engineer': {
                months: [
                    'Month 1-2: Linux & Networking Basics',
                    'Month 3: AWS Cloud Fundamentals',
                    'Month 4: Docker & Containerization',
                    'Month 5-6: Kubernetes & Orchestration', 
                    'Month 7: CI/CD Pipelines & Automation',
                    'Month 8: Infrastructure as Code & Job Preparation'
                ],
                projects: ['Microservices Deployment', 'CI/CD Pipeline', 'Infrastructure Automation', 'Monitoring Dashboard'],
                companies: ['Microsoft', 'Amazon', 'Google Cloud', 'Tech Mahindra']
            }
        };

        const details = roadmapData[title];
        if (!details) {
            console.warn('⚠️ No data found for roadmap:', title);
            showNotification(`Detailed roadmap for ${title} coming soon!`, 'info');
            return;
        }

        // Remove any existing roadmap modal
        const existing = document.getElementById('roadmapDetailModal');
        if (existing) existing.remove();

        const modalHTML = `
            <div id="roadmapDetailModal" style="
                position: fixed; top: 0; left: 0; right: 0; bottom: 0;
                background: rgba(0, 0, 0, 0.9); display: flex; align-items: center; 
                justify-content: center; z-index: 2500; padding: 20px;
                opacity: 0; transition: opacity 0.3s ease;
            ">
                <div style="
                    background: #181818; border: 1px solid #333; border-radius: 12px;
                    max-width: 700px; width: 100%; max-height: 90vh; overflow-y: auto;
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
                    transform: translateY(-20px); transition: transform 0.3s ease;
                ">
                    <div style="
                        display: flex; justify-content: space-between; align-items: center;
                        padding: 24px; border-bottom: 1px solid #333;
                    ">
                        <div>
                            <h2 style="color: #fff; margin: 0; font-size: 28px; font-weight: 600;">${title}</h2>
                            <p style="color: #fff; margin: 8px 0 0 0; font-size: 20px; font-weight: bold;">${salary}</p>
                        </div>
                        <button id="closeRoadmapModal" style="
                            background: none; border: none; color: #e0e0e0; font-size: 28px;
                            cursor: pointer; padding: 8px; border-radius: 4px; width: 40px; height: 40px;
                            display: flex; align-items: center; justify-content: center;
                        " title="Close">&times;</button>
                    </div>
                    <div style="padding: 24px;">
                        <div style="margin-bottom: 32px;">
                            <h3 style="color: #fff; margin-bottom: 16px; font-size: 20px;">📚 8-Month Learning Journey</h3>
                            <div style="space-y: 12px;">
                                ${details.months.map(month => `
                                    <div style="
                                        padding: 12px 16px; background: #333; border-radius: 8px;
                                        border-left: 4px solid #fff; margin-bottom: 8px;
                                        color: #fff; font-size: 15px; line-height: 1.5;
                                    ">${month}</div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div style="margin-bottom: 32px;">
                            <h3 style="color: #fff; margin-bottom: 16px; font-size: 20px;">🛠️ Portfolio Projects</h3>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px;">
                                ${details.projects.map(project => `
                                    <div style="
                                        padding: 16px; background: #333; border-radius: 8px;
                                        text-align: center; color: #fff; font-weight: 500;
                                        font-size: 14px; line-height: 1.4;
                                    ">${project}</div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div style="margin-bottom: 32px;">
                            <h3 style="color: #fff; margin-bottom: 16px; font-size: 20px;">🏢 Hiring Partners</h3>
                            <div style="display: flex; flex-wrap: wrap; gap: 12px;">
                                ${details.companies.map(company => `
                                    <span style="
                                        padding: 8px 16px; background: #333; border-radius: 20px;
                                        color: #fff; font-size: 14px; font-weight: 500;
                                        border: 1px solid #555;
                                    ">${company}</span>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div style="text-align: center;">
                            <button id="startRoadmapBtn" style="
                                background: #fff; color: #000; border: none; padding: 16px 32px;
                                border-radius: 8px; font-size: 18px; font-weight: 600;
                                cursor: pointer; transition: all 0.2s ease;
                                box-shadow: 0 4px 12px rgba(255, 255, 255, 0.2);
                            ">Start This Roadmap - FREE</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        document.body.style.overflow = 'hidden';

        const modal = document.getElementById('roadmapDetailModal');
        const closeBtn = document.getElementById('closeRoadmapModal');
        const startBtn = document.getElementById('startRoadmapBtn');
        const modalContent = modal.querySelector('div > div');

        // Animate modal in
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        }, 50);

        console.log('✅ Roadmap modal created and shown');

        function closeRoadmapModal() {
            console.log('🚪 Closing roadmap modal');
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = 'auto';
            }, 300);
        }

        closeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            closeRoadmapModal();
        });

        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeRoadmapModal();
            }
        });
        
        startBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🚀 Start roadmap button clicked');
            closeRoadmapModal();
            
            setTimeout(() => {
                if (registerModal) {
                    openModal(registerModal);
                    setTimeout(() => {
                        const fresherTab = registerModal.querySelector('[data-tab="fresher"]');
                        if (fresherTab) fresherTab.click();
                    }, 200);
                }
            }, 100);
        });
    }

    // Setup Tab System
    function setupTabSystem() {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const tabType = this.getAttribute('data-tab');
                const modalBody = this.closest('.modal-body');
                
                if (!modalBody) return;
                
                // Update active tab
                modalBody.querySelectorAll('.tab-btn').forEach(tab => tab.classList.remove('active'));
                this.classList.add('active');
                
                // Show/hide fields
                const fresherFields = modalBody.querySelectorAll('.fresher-only');
                const companyFields = modalBody.querySelectorAll('.company-only');
                
                if (tabType === 'fresher') {
                    fresherFields.forEach(field => field.classList.remove('hidden'));
                    companyFields.forEach(field => field.classList.add('hidden'));
                } else {
                    fresherFields.forEach(field => field.classList.add('hidden'));
                    companyFields.forEach(field => field.classList.remove('hidden'));
                }
            });
        });
    }

    // Setup Contact Form - Fixed
    function setupContactForm() {
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('📧 Contact form submitted');
                
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                // Show loading state
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    showNotification('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
                    this.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            });
            console.log('✅ Contact form initialized');
        }
    }

    // Setup Modal Backdrop Clicks
    function setupModalBackdrops() {
        [loginModal, registerModal].forEach(modal => {
            if (modal) {
                modal.addEventListener('click', function(e) {
                    if (e.target === modal) {
                        console.log('🎭 Modal backdrop clicked');
                        closeModal(modal);
                    }
                });
            }
        });
    }

    // Notification System
    function showNotification(message, type = 'info') {
        console.log('📢 Notification:', message, type);
        
        // Add styles if not exist
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed; top: 100px; right: 20px; max-width: 400px; z-index: 3000;
                    background: #333; color: #fff; padding: 16px; border-radius: 8px;
                    border: 1px solid #fff; box-shadow: 0 10px 25px rgba(0,0,0,0.5);
                    opacity: 0; transform: translateX(100%); transition: all 0.3s ease;
                }
                .notification.show { opacity: 1; transform: translateX(0); }
                .notification-content { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
                .notification-message { flex: 1; font-size: 14px; font-weight: 500; line-height: 1.4; }
                .notification-close { 
                    background: none; border: none; color: #fff; font-size: 18px; cursor: pointer; 
                    padding: 0; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; 
                }
                @media (max-width: 768px) { .notification { right: 10px; left: 10px; max-width: none; } }
            `;
            document.head.appendChild(style);
        }
        
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
    
    // Make showNotification globally available
    window.showNotification = showNotification;

    // Setup Scroll to Top Button
    function setupScrollButton() {
        const scrollBtn = document.createElement('button');
        scrollBtn.innerHTML = '↑';
        scrollBtn.style.cssText = `
            position: fixed; bottom: 20px; right: 20px; width: 50px; height: 50px;
            background: #fff; color: #000; border: none; border-radius: 50px;
            font-size: 18px; font-weight: bold; cursor: pointer;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 1000;
            opacity: 0; visibility: hidden; transition: all 0.3s ease;
        `;
        
        scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        document.body.appendChild(scrollBtn);
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.visibility = 'visible';
            } else {
                scrollBtn.style.opacity = '0';
                scrollBtn.style.visibility = 'hidden';
            }
        });
    }

    // Setup ESC Key Handler
    function setupKeyHandlers() {
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                console.log('⚡ ESC pressed - closing modals');
                
                // Close regular modals
                [loginModal, registerModal].forEach(modal => {
                    if (modal && !modal.classList.contains('hidden')) {
                        closeModal(modal);
                    }
                });
                
                // Close roadmap modal
                const roadmapModal = document.getElementById('roadmapDetailModal');
                if (roadmapModal) {
                    roadmapModal.style.opacity = '0';
                    setTimeout(() => {
                        roadmapModal.remove();
                        document.body.style.overflow = 'auto';
                    }, 300);
                }
            }
        });
    }

    // Initialize All Systems
    try {
        setupNavigation();
        setupLoginSystem();  
        setupRegistrationSystem();
        setupRoadmapSystem();
        setupTabSystem();
        setupContactForm();
        setupModalBackdrops();
        setupScrollButton();
        setupKeyHandlers();
        
        console.log('✅ All systems initialized successfully!');
        console.log(`
🚀 Laone Platform Ready!

✨ Features Active:
   🔐 Login & Registration System
   🗺️ Interactive Roadmap Details  
   🧭 Smooth Navigation
   📧 Contact Form with Feedback
   📱 Mobile Responsive
   🎨 Black & White Theme
   ⌨️ ESC Key Support

📞 Contact: techmatelabs@gmail.com
🌟 Ready to transform careers with Laone!
        `);
        
    } catch (error) {
        console.error('❌ Initialization error:', error);
    }
}