// Education level to page mapping - CRITICAL FOR FORM REDIRECTION
const educationMapping = {
  "class-10th": "career-after-10th",
  "class-12th": "career-after-12th",
  "undergraduate": "career-after-graduation", 
  "postgraduate": "career-after-masters",
  "phd-doctorate": "phd-career-options",
  "working-professional": "career-after-graduation"
};

// Modal content templates
const modalContent = {
  'science-modal': {
    title: 'Science Stream - Detailed Information',
    content: `
      <h4>Career Opportunities</h4>
      <ul>
        <li><strong>Engineering:</strong> Computer Science, Mechanical, Civil, Electrical, Aerospace</li>
        <li><strong>Medical:</strong> MBBS, BDS, BAMS, Pharmacy, Nursing</li>
        <li><strong>Research:</strong> Pure Sciences, Applied Sciences, R&D</li>
        <li><strong>Technology:</strong> IT, Software Development, Data Science</li>
      </ul>
      
      <h4>Required Skills</h4>
      <p>Strong foundation in Mathematics, Physics, Chemistry, and Biology. Analytical thinking, problem-solving abilities, and attention to detail are crucial.</p>
      
      <h4>Growth Prospects</h4>
      <p>STEM fields are experiencing unprecedented growth with emerging technologies like AI, IoT, and biotechnology creating new opportunities daily.</p>
      
      <h4>Entrance Exams</h4>
      <ul>
        <li>JEE Main & Advanced (Engineering)</li>
        <li>NEET (Medical)</li>
        <li>KVPY (Research)</li>
        <li>Various state-level entrance exams</li>
      </ul>
      
      <h4>Salary Prospects</h4>
      <p>₹3-20 LPA after graduation with potential for much higher packages in top companies.</p>
    `
  },
  'commerce-modal': {
    title: 'Commerce Stream - Detailed Information',
    content: `
      <h4>Career Opportunities</h4>
      <ul>
        <li><strong>Chartered Accountancy:</strong> CA, CMA, CS</li>
        <li><strong>Banking & Finance:</strong> Investment Banking, Corporate Finance, Risk Management</li>
        <li><strong>Business Management:</strong> MBA, BBA, Entrepreneurship</li>
        <li><strong>Economics:</strong> Economic Analysis, Policy Making, Consulting</li>
      </ul>
      
      <h4>Required Skills</h4>
      <p>Strong numerical abilities, understanding of business concepts, analytical thinking, and communication skills.</p>
      
      <h4>Growth Prospects</h4>
      <p>The financial sector continues to grow with digitalization creating new opportunities in fintech, digital banking, and financial analytics.</p>
      
      <h4>Entrance Exams</h4>
      <ul>
        <li>CA Foundation</li>
        <li>Banking Exams (IBPS, SBI)</li>
        <li>Management Entrance Exams</li>
      </ul>
      
      <h4>Salary Prospects</h4>
      <p>₹2-15 LPA after graduation with excellent growth potential in finance and banking sectors.</p>
    `
  },
  'arts-modal': {
    title: 'Arts/Humanities Stream - Detailed Information',
    content: `
      <h4>Career Opportunities</h4>
      <ul>
        <li><strong>Law:</strong> Advocate, Judge, Legal Consultant, Corporate Law</li>
        <li><strong>Journalism:</strong> Reporter, Editor, Content Writer, Digital Media</li>
        <li><strong>Psychology:</strong> Clinical Psychology, Counseling, HR</li>
        <li><strong>Social Work:</strong> NGO, Government Services, Community Development</li>
      </ul>
      
      <h4>Required Skills</h4>
      <p>Excellent communication skills, critical thinking, creativity, empathy, and strong analytical abilities.</p>
      
      <h4>Growth Prospects</h4>
      <p>Creative industries, digital content, and social services are expanding rapidly with increasing emphasis on mental health and social welfare.</p>
      
      <h4>Entrance Exams</h4>
      <ul>
        <li>CLAT (Law)</li>
        <li>JMI Mass Communication</li>
        <li>DU Arts Entrance</li>
        <li>Various university-specific exams</li>
      </ul>
      
      <h4>Salary Prospects</h4>
      <p>₹2-12 LPA after graduation with diverse opportunities across multiple sectors.</p>
    `
  },
  'engineering-modal': {
    title: 'Engineering - Detailed Information',
    content: `
      <h4>Top Engineering Branches</h4>
      <ul>
        <li><strong>Computer Science:</strong> Software Development, AI/ML, Cybersecurity - Very High Demand</li>
        <li><strong>Electronics & Communication:</strong> IoT, Embedded Systems, Telecommunications</li>
        <li><strong>Mechanical:</strong> Automotive, Aerospace, Manufacturing, Robotics</li>
        <li><strong>Civil:</strong> Infrastructure, Smart Cities, Environmental Engineering</li>
      </ul>
      
      <h4>Entrance Exams</h4>
      <ul>
        <li>JEE Main (All NITs, IIITs, CFTIs)</li>
        <li>JEE Advanced (IITs)</li>
        <li>BITSAT (BITS Pilani)</li>
        <li>State Engineering Entrance Exams</li>
      </ul>
      
      <h4>Career Prospects</h4>
      <p>Starting salaries range from ₹3-50 LPA with top companies offering higher packages. Growth opportunities include technical leadership, management roles, and entrepreneurship.</p>
      
      <h4>Industry Demand</h4>
      <p>Technology sector is booming with very high demand in AI, machine learning, software development, and emerging technologies.</p>
    `
  },
  'medical-modal': {
    title: 'Medical - Detailed Information',
    content: `
      <h4>Medical Specializations</h4>
      <ul>
        <li><strong>MBBS:</strong> General Medicine - 5.5 years including internship</li>
        <li><strong>BDS:</strong> Dental Sciences - 5 years including internship</li>
        <li><strong>BAMS:</strong> Ayurvedic Medicine - 5.5 years</li>
        <li><strong>BHMS:</strong> Homeopathic Medicine - 5.5 years</li>
        <li><strong>Nursing:</strong> Various specializations - 4 years</li>
      </ul>
      
      <h4>Entrance Exams</h4>
      <ul>
        <li>NEET UG (Primary medical entrance)</li>
        <li>AIIMS (All India Institute of Medical Sciences)</li>
        <li>JIPMER (Jawaharlal Institute of Postgraduate Medical Education)</li>
      </ul>
      
      <h4>Career Prospects</h4>
      <p>Starting salaries range from ₹5-30 LPA with excellent growth potential. Healthcare is always in demand with opportunities in hospitals, clinics, research, and healthcare administration.</p>
      
      <h4>Growth Prospects</h4>
      <p>Excellent - Healthcare sector is expanding rapidly with specialization opportunities and high earning potential.</p>
    `
  },
  'commerce12-modal': {
    title: 'Commerce & Management - Detailed Information',
    content: `
      <h4>Programs Available</h4>
      <ul>
        <li><strong>B.Com:</strong> Bachelor of Commerce - Foundation in business</li>
        <li><strong>BBA:</strong> Bachelor of Business Administration - Management focus</li>
        <li><strong>CA:</strong> Chartered Accountancy - Professional accounting</li>
        <li><strong>CS:</strong> Company Secretary - Corporate governance</li>
        <li><strong>CMA:</strong> Cost and Management Accountancy</li>
      </ul>
      
      <h4>Entrance Exams</h4>
      <ul>
        <li>DU JAT (Delhi University Joint Admission Test)</li>
        <li>IPM (Integrated Program in Management)</li>
        <li>NPAT (NMIMS Programs After Twelfth)</li>
        <li>SET (Symbiosis Entrance Test)</li>
      </ul>
      
      <h4>Skills Required</h4>
      <p>Analytical thinking, communication skills, leadership abilities, and understanding of business concepts.</p>
      
      <h4>Career Prospects</h4>
      <p>Starting salaries range from ₹2-20 LPA with high growth potential in business and finance sectors.</p>
    `
  },
  'tech-modal': {
    title: 'Information Technology - Detailed Information',
    content: `
      <h4>Career Roles</h4>
      <ul>
        <li><strong>Software Developer:</strong> Application and web development</li>
        <li><strong>Data Scientist:</strong> Analytics and machine learning</li>
        <li><strong>AI Engineer:</strong> Artificial intelligence and automation</li>
        <li><strong>Cybersecurity Analyst:</strong> Information security and protection</li>
        <li><strong>Cloud Architect:</strong> Cloud infrastructure and services</li>
      </ul>
      
      <h4>Required Skills</h4>
      <p>Programming languages (Python, Java, JavaScript), problem-solving, analytical thinking, and continuous learning mindset.</p>
      
      <h4>Certifications</h4>
      <ul>
        <li>AWS, Google Cloud, Microsoft Azure (Cloud)</li>
        <li>Oracle, Microsoft, IBM (Enterprise)</li>
        <li>Cisco, CompTIA (Networking & Security)</li>
      </ul>
      
      <h4>Career Growth</h4>
      <p>Salary: ₹3-25 LPA | Growth Rate: 25% annually | Very high demand with excellent career progression opportunities.</p>
    `
  },
  'finance-modal': {
    title: 'Finance & Banking - Detailed Information',
    content: `
      <h4>Career Roles</h4>
      <ul>
        <li><strong>Investment Banker:</strong> Capital markets and corporate finance</li>
        <li><strong>Financial Analyst:</strong> Investment analysis and portfolio management</li>
        <li><strong>Risk Manager:</strong> Risk assessment and mitigation strategies</li>
        <li><strong>Portfolio Manager:</strong> Investment portfolio optimization</li>
      </ul>
      
      <h4>Required Skills</h4>
      <p>Financial modeling, risk analysis, market research, analytical thinking, and strong communication skills.</p>
      
      <h4>Professional Certifications</h4>
      <ul>
        <li>CFA (Chartered Financial Analyst)</li>
        <li>FRM (Financial Risk Manager)</li>
        <li>PRM (Professional Risk Manager)</li>
        <li>CPA (Certified Public Accountant)</li>
      </ul>
      
      <h4>Career Growth</h4>
      <p>Salary: ₹4-30 LPA | Growth Rate: 15% annually | High demand with excellent earning potential in financial services.</p>
    `
  },
  'government-modal': {
    title: 'Government Jobs - Detailed Information',
    content: `
      <h4>Major Categories</h4>
      <ul>
        <li><strong>SSC:</strong> Staff Selection Commission - CGL, CHSL, MTS, JE</li>
        <li><strong>Banking:</strong> IBPS PO, IBPS Clerk, SBI PO, RBI Grade B</li>
        <li><strong>Railways:</strong> RRB NTPC, RRB Group D, RRB ALP, RRB JE</li>
        <li><strong>UPSC:</strong> Civil Services, Engineering Services</li>
      </ul>
      
      <h4>Benefits</h4>
      <ul>
        <li>Job security and pension benefits</li>
        <li>Medical benefits for family</li>
        <li>Work-life balance</li>
        <li>Social status and respect</li>
      </ul>
      
      <h4>Preparation Time</h4>
      <p>6-18 months depending on the exam and your preparation level. Consistent study and practice are key to success.</p>
      
      <h4>Salary Range</h4>
      <p>₹2-15 LPA with additional benefits, allowances, and pension after retirement.</p>
    `
  }
};

// DOM Elements
let careerForm, themeToggle, navLinks, pages, modal, modalTitle, modalBody;

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 CareerCompass application starting...');
  
  try {
    // Get DOM elements with error checking
    careerForm = document.getElementById('careerForm');
    themeToggle = document.getElementById('themeToggle');
    navLinks = document.querySelectorAll('.nav-link');
    pages = document.querySelectorAll('.page');
    modal = document.getElementById('modal');
    modalTitle = document.getElementById('modal-title');
    modalBody = document.getElementById('modal-body');

    // Log element availability
    console.log('DOM Elements Found:');
    console.log('- Career Form:', !!careerForm);
    console.log('- Theme Toggle:', !!themeToggle);
    console.log('- Navigation Links:', navLinks.length);
    console.log('- Pages:', pages.length);
    console.log('- Modal:', !!modal);

    // Initialize components
    initializeTheme();
    initializeNavigation();
    initializeForm();
    initializeModals();
    
    console.log('✅ Application initialized successfully');
  } catch (error) {
    console.error('❌ Error during initialization:', error);
  }
});

// Theme Management
function initializeTheme() {
  console.log('🎨 Initializing theme...');
  const savedTheme = 'light';
  setTheme(savedTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
    console.log('🎨 Theme toggle event listener attached');
  }
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-color-scheme', theme);
  const themeIcon = document.querySelector('.theme-icon');
  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
  console.log('🎨 Theme set to:', theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-color-scheme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

// Navigation Management
function initializeNavigation() {
  console.log('🧭 Initializing navigation...');
  
  if (navLinks && navLinks.length > 0) {
    navLinks.forEach((link, index) => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('🧭 Navigation clicked:', this.textContent);
        
        const href = this.getAttribute('href');
        if (href === '#home' || !href) {
          navigateToPage('homepage');
          updateActiveNavLink(this);
        } else {
          // For other nav items, just show a notification for now
          showNotification(`${this.textContent} section coming soon!`, 'info');
        }
      });
      console.log(`🧭 Nav link ${index + 1} initialized: ${link.textContent}`);
    });
  }
}

function navigateToPage(pageId) {
  console.log('🧭 Navigating to page:', pageId);
  
  // Hide all pages
  if (pages && pages.length > 0) {
    pages.forEach(page => {
      page.classList.remove('active');
    });
  }
  
  // Show target page
  let targetPage = document.getElementById(pageId);
  if (!targetPage && pageId !== 'homepage') {
    console.log('⚠️ Page not found, defaulting to homepage');
    targetPage = document.getElementById('homepage');
  }
  
  if (targetPage) {
    targetPage.classList.add('active');
    console.log('✅ Successfully navigated to:', pageId);
    
    // Update URL
    window.history.pushState({page: pageId}, '', `#${pageId}`);
  } else {
    console.error('❌ Target page not found:', pageId);
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateActiveNavLink(activeLink) {
  if (navLinks && navLinks.length > 0) {
    navLinks.forEach(link => {
      link.classList.remove('active');
    });
  }
  if (activeLink) {
    activeLink.classList.add('active');
  }
}

// Form Management - CRITICAL FUNCTIONALITY
function initializeForm() {
  console.log('📝 Initializing form...');
  
  if (!careerForm) {
    console.error('❌ Career form not found! Form functionality will not work.');
    return;
  }

  console.log('📝 Form found with ID:', careerForm.id);
  
  // Add submit event listener
  careerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    console.log('🚀 Form submit event triggered');
    handleFormSubmission(e);
  });
  
  // Add change listeners for debugging
  const formInputs = careerForm.querySelectorAll('input, select');
  console.log('📝 Found', formInputs.length, 'form inputs');
  
  formInputs.forEach((input, index) => {
    input.addEventListener('change', function() {
      console.log(`📝 Input ${index + 1} changed:`, this.name || this.id, '=', this.value);
    });
  });
  
  console.log('📝 Form initialization complete');
}

function handleFormSubmission(e) {
  console.log('🚀 Processing form submission...');
  
  // Get form data directly from form elements
  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const educationLevel = document.getElementById('educationLevel').value;
  const phone = document.getElementById('phone').value.trim();
  const age = document.getElementById('age').value;
  const location = document.getElementById('location').value;
  
  console.log('📊 Form Data:');
  console.log('- Full Name:', fullName);
  console.log('- Email:', email);
  console.log('- Education Level:', educationLevel);
  console.log('- Phone:', phone);
  console.log('- Age:', age);
  console.log('- Location:', location);
  
  // Validate required fields
  if (!validateFormData(fullName, email, educationLevel)) {
    console.log('❌ Form validation failed');
    return;
  }
  
  console.log('✅ Form validation passed');
  
  // Show loading state
  const submitBtn = careerForm.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.classList.add('btn--loading');
    submitBtn.disabled = true;
    console.log('⏳ Submit button set to loading state');
  }
  
  // Show success notification
  showNotification('Form submitted successfully! Redirecting to your career guide...', 'success');
  
  // Navigate to appropriate career page
  setTimeout(() => {
    console.log('🎯 Determining target page for education level:', educationLevel);
    navigateToCareerPage(educationLevel);
    
    // Reset form and button
    if (submitBtn) {
      submitBtn.classList.remove('btn--loading');
      submitBtn.disabled = false;
    }
    
    // Reset form after successful submission
    careerForm.reset();
    clearFormValidation();
    
    console.log('✅ Form submission process completed');
  }, 1500);
}

function validateFormData(fullName, email, educationLevel) {
  console.log('🔍 Validating form data...');
  
  // Clear previous validation states
  clearFormValidation();
  
  let isValid = true;
  
  // Validate full name
  if (!fullName) {
    showFieldError('fullName', 'Full name is required');
    isValid = false;
  }
  
  // Validate email
  if (!email) {
    showFieldError('email', 'Email is required');
    isValid = false;
  } else if (!isValidEmail(email)) {
    showFieldError('email', 'Please enter a valid email address');
    isValid = false;
  }
  
  // Validate education level
  if (!educationLevel) {
    showFieldError('educationLevel', 'Please select your education level');
    isValid = false;
  }
  
  console.log('🔍 Validation result:', isValid ? 'PASSED' : 'FAILED');
  return isValid;
}

function clearFormValidation() {
  const formControls = document.querySelectorAll('.form-control');
  formControls.forEach(field => {
    field.classList.remove('error', 'success');
  });
  
  const errorMessages = document.querySelectorAll('.error-message');
  errorMessages.forEach(msg => msg.remove());
}

function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (field) {
    field.classList.add('error');
    
    const errorDiv = document.createElement('span');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
    
    console.log('❌ Validation error for', fieldId + ':', message);
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// CRITICAL: Career Page Navigation
function navigateToCareerPage(educationLevel) {
  console.log('🎯 Starting career page navigation...');
  console.log('🎯 Education level:', educationLevel);
  console.log('🎯 Available mappings:', educationMapping);
  
  // Get target page ID from mapping
  const targetPageId = educationMapping[educationLevel];
  
  if (targetPageId) {
    console.log('🎯 Mapped to page:', targetPageId);
    
    // Check if page exists
    const targetPage = document.getElementById(targetPageId);
    if (targetPage) {
      console.log('✅ Target page found, navigating...');
      navigateToPage(targetPageId);
      
      // Update navigation if possible
      const navLink = document.querySelector(`[href="#${targetPageId}"]`);
      if (navLink) {
        updateActiveNavLink(navLink);
      }
      
      console.log('🎯 Navigation completed successfully');
    } else {
      console.error('❌ Target page not found in DOM:', targetPageId);
      console.log('Available pages:', Array.from(pages).map(p => p.id));
      navigateToPage('homepage');
    }
  } else {
    console.error('❌ No mapping found for education level:', educationLevel);
    console.log('Available education levels:', Object.keys(educationMapping));
    showNotification('Education level not recognized. Staying on homepage.', 'error');
  }
}

// Modal Management
function initializeModals() {
  console.log('🔍 Initializing modals...');
  
  // Close modal when clicking outside
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
  
  console.log('🔍 Modal event listeners attached');
}

function openModal(modalId) {
  console.log('🔍 Opening modal:', modalId);
  const content = modalContent[modalId];
  
  if (content && modal && modalTitle && modalBody) {
    modalTitle.textContent = content.title;
    modalBody.innerHTML = content.content;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    console.log('✅ Modal opened successfully');
  } else {
    console.error('❌ Modal error:', {
      contentExists: !!content,
      modalExists: !!modal,
      titleExists: !!modalTitle,
      bodyExists: !!modalBody
    });
    showNotification('Unable to open modal. Please try again.', 'error');
  }
}

function closeModal() {
  console.log('❌ Closing modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

// Notification System
function showNotification(message, type = 'info') {
  console.log('🔔 Showing notification:', message, '| Type:', type);
  
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-surface);
    color: var(--color-text);
    padding: var(--space-16);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    border-left: 4px solid var(--color-${type === 'success' ? 'success' : type === 'error' ? 'error' : 'primary'});
    z-index: 1001;
    max-width: 300px;
    transform: translateX(100%);
    transition: transform var(--duration-normal) var(--ease-standard);
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 4000);
}

// Enhanced form interactions
document.addEventListener('input', function(e) {
  if (e.target.matches('.form-control')) {
    // Remove error state on input
    e.target.classList.remove('error');
    const errorMsg = e.target.parentNode.querySelector('.error-message');
    if (errorMsg) {
      errorMsg.remove();
    }
    
    // Add success state for valid inputs
    if (e.target.value.trim()) {
      if (e.target.type === 'email') {
        if (isValidEmail(e.target.value)) {
          e.target.classList.add('success');
        } else {
          e.target.classList.remove('success');
        }
      } else {
        e.target.classList.add('success');
      }
    } else {
      e.target.classList.remove('success');
    }
  }
});

// Action button handlers
document.addEventListener('click', function(e) {
  if (e.target.matches('.btn--secondary, .btn--outline')) {
    console.log('🔘 Action button clicked:', e.target.textContent);
    e.target.style.opacity = '0.7';
    e.target.style.pointerEvents = 'none';
    
    setTimeout(() => {
      e.target.style.opacity = '1';
      e.target.style.pointerEvents = 'auto';
      
      if (e.target.textContent.includes('Counseling')) {
        showNotification('Counseling session booking feature will be available soon!', 'info');
      } else if (e.target.textContent.includes('Download')) {
        showNotification('Career guide download will be available soon!', 'info');
      } else if (e.target.textContent.includes('Assessment')) {
        showNotification('Assessment test feature will be available soon!', 'info');
      }
    }, 800);
  }
});

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;

// Browser navigation handling
window.addEventListener('popstate', function(e) {
  if (e.state && e.state.page) {
    console.log('🔙 Browser navigation:', e.state.page);
    navigateToPage(e.state.page);
  }
});

// Debug logging
console.log('📁 JavaScript loaded successfully');
console.log('🎯 Education mappings available:', Object.keys(educationMapping).length);
console.log('🔍 Modal content available:', Object.keys(modalContent).length);