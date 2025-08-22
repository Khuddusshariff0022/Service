// Configuration object - all business details are configurable here
const config = {
    business: {
        name: "sufityan Home Services",
        phone: "+91-0000000000",
        email: "Sufiyan@quickfixhome.com",
        address: "123 Service Street, Shimoga, Karnataka 577201",
        hours: "Mon-Sat: 8AM-8PM, Sun: 10AM-6PM"
    },
    services: [{
            name: "AC Repair & Service",
            description: "Complete AC repair, installation, and maintenance for all brands",
            icon: "fas fa-snowflake"
        },
        {
            name: "Washing Machine Repair",
            description: "Expert repair services for all types of washing machines",
            icon: "fas fa-tshirt"
        },
        {
            name: "Refrigerator Repair",
            description: "Professional refrigerator and freezer repair services",
            icon: "fas fa-thermometer-half"
        },
        {
            name: "Microwave Repair",
            description: "Quick and reliable microwave oven repair services",
            icon: "fas fa-microchip"
        },
        {
            name: "Water Heater Service",
            description: "Water heater installation, repair, and maintenance",
            icon: "fas fa-fire"
        },
        {
            name: "Dishwasher Repair",
            description: "Complete dishwasher repair and maintenance services",
            icon: "fas fa-utensils"
        }
    ],
    testimonials: [{
            name: "Rajesh Kumar",
            text: "Excellent service! Fixed my AC within 2 hours of calling.",
            rating: 5
        },
        {
            name: "Priya Sharma",
            text: "Very professional team. Washing machine works like new now.",
            rating: 5
        },
        {
            name: "Amit Patel",
            text: "Quick response and affordable prices. Highly recommended!",
            rating: 5
        }
    ],
    social: {
        facebook: "https://facebook.com/quickfixhome",
        instagram: "https://instagram.com/quickfixhome",
        twitter: "https://twitter.com/quickfixhome"
    }
};

// Global variables
let currentBookingData = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

// Initialize app with configuration data
function initializeApp() {
    populateBusinessInfo();
    populateServices();
    populateTestimonials();
    populateSocialLinks();
    setupDateInput();
}

// Populate business information throughout the site
function populateBusinessInfo() {
    const elements = {
        'business-name': config.business.name,
        'footer-business-name': config.business.name,
        'footer-bottom-name': config.business.name,
        'contact-phone': config.business.phone,
        'footer-phone': config.business.phone,
        'contact-email': config.business.email,
        'footer-email': config.business.email,
        'contact-address': config.business.address,
        'footer-address': config.business.address.split(',').slice(-2).join(',').trim(),
        'contact-hours': config.business.hours
    };

    Object.entries(elements).forEach(([id, content]) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = content;
        }
    });
}

// Populate services section and form dropdown
function populateServices() {
    const servicesGrid = document.getElementById('services-grid');
    const serviceSelect = document.getElementById('service');
    const footerServices = document.getElementById('footer-services');

    // Clear existing content
    servicesGrid.innerHTML = '';
    serviceSelect.innerHTML = '<option value="">Select a service</option>';
    footerServices.innerHTML = '';

    config.services.forEach(service => {
        // Create service card
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
      <div class="service-icon">
        <i class="${service.icon}"></i>
      </div>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <button class="btn btn--primary" onclick="bookService('${service.name}')">
        <i class="fas fa-calendar-plus"></i>
        Book Now
      </button>
    `;
        servicesGrid.appendChild(serviceCard);

        // Add to service dropdown
        const option = document.createElement('option');
        option.value = service.name;
        option.textContent = service.name;
        serviceSelect.appendChild(option);

        // Add to footer services
        const footerService = document.createElement('li');
        footerService.innerHTML = `<a href="#services">${service.name}</a>`;
        footerServices.appendChild(footerService);
    });
}

// Populate testimonials section
function populateTestimonials() {
    const testimonialsGrid = document.getElementById('testimonials-grid');
    testimonialsGrid.innerHTML = '';

    config.testimonials.forEach(testimonial => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';

        const stars = '★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating);

        testimonialCard.innerHTML = `
      <div class="testimonial-stars">${stars}</div>
      <p class="testimonial-text">"${testimonial.text}"</p>
      <div class="testimonial-author">- ${testimonial.name}</div>
    `;
        testimonialsGrid.appendChild(testimonialCard);
    });
}

// Populate social media links
function populateSocialLinks() {
    document.getElementById('facebook-link').href = config.social.facebook;
    document.getElementById('instagram-link').href = config.social.instagram;
    document.getElementById('twitter-link').href = config.social.twitter;
}

// Setup date input with minimum date as today
function setupDateInput() {
    const dateInput = document.getElementById('date');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const minDate = tomorrow.toISOString().split('T')[0];
    dateInput.min = minDate;
    dateInput.value = minDate;
}

// Setup event listeners
function setupEventListeners() {
    const form = document.getElementById('booking-form');
    form.addEventListener('submit', handleFormSubmit);

    // Mobile menu toggle (if implemented)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // Close modal when clicking outside
    const modal = document.getElementById('success-modal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Setup WhatsApp and Email buttons
    document.getElementById('whatsapp-btn').addEventListener('click', sendWhatsApp);
    document.getElementById('email-btn').addEventListener('click', sendEmail);
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();

    if (validateForm()) {
        const formData = collectFormData();
        currentBookingData = formData;
        showSuccessModal(formData);
        resetForm();
    }
}

// Validate form fields
function validateForm() {
    const requiredFields = ['name', 'phone', 'email', 'service'];
    let isValid = true;

    // Clear previous error messages
    document.querySelectorAll('.error-message').forEach(msg => msg.remove());
    document.querySelectorAll('.form-control.error').forEach(field => {
        field.classList.remove('error');
    });

    requiredFields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        const value = field.value.trim();

        if (!value) {
            showFieldError(field, `${getFieldLabel(fieldName)} is required`);
            isValid = false;
        } else if (fieldName === 'email' && !isValidEmail(value)) {
            showFieldError(field, 'Please enter a valid email address');
            isValid = false;
        } else if (fieldName === 'phone' && !isValidPhone(value)) {
            showFieldError(field, 'Please enter a valid phone number');
            isValid = false;
        }
    });

    return isValid;
}

// Show field error
function showFieldError(field, message) {
    field.classList.add('error');

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;

    field.parentNode.appendChild(errorDiv);
}

// Get field label for error messages
function getFieldLabel(fieldName) {
    const labels = {
        'name': 'Full Name',
        'phone': 'Phone Number',
        'email': 'Email Address',
        'service': 'Service Required'
    };
    return labels[fieldName] || fieldName;
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone number format
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// Collect form data
function collectFormData() {
    return {
        name: document.getElementById('name').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        email: document.getElementById('email').value.trim(),
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        message: document.getElementById('message').value.trim()
    };
}

// Show success modal with booking summary
function showSuccessModal(formData) {
    const modal = document.getElementById('success-modal');
    const summaryDiv = document.getElementById('booking-summary');

    const formattedDate = formData.date ? new Date(formData.date).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }) : 'Not specified';

    summaryDiv.innerHTML = `
    <div class="booking-summary">
      <h4>Booking Details:</h4>
      <p><strong>Name:</strong> ${formData.name}</p>
      <p><strong>Phone:</strong> ${formData.phone}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Service:</strong> ${formData.service}</p>
      <p><strong>Preferred Date:</strong> ${formattedDate}</p>
      <p><strong>Preferred Time:</strong> ${formData.time || 'Flexible'}</p>
      ${formData.message ? `<p><strong>Message:</strong> ${formData.message}</p>` : ''}
    </div>
  `;
  
  modal.classList.remove('hidden');
}

// Close modal
function closeModal() {
  document.getElementById('success-modal').classList.add('hidden');
}

// Send booking via WhatsApp
function sendWhatsApp() {
  if (!currentBookingData) return;

  const data = currentBookingData;
  const message = createWhatsAppMessage(data);
  const phoneNumber = config.business.phone.replace(/[\s\-\+]/g, '');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  
  window.open(whatsappUrl, '_blank');
  closeModal();
}

// Create WhatsApp message
function createWhatsAppMessage(data) {
  const formattedDate = data.date ? new Date(data.date).toLocaleDateString('en-IN') : 'Flexible';
  
  return `🏠 *New Service Booking Request*

👤 *Customer Details:*
Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}

🔧 *Service Details:*
Service Required: ${data.service}
Preferred Date: ${formattedDate}
Preferred Time: ${data.time || 'Flexible'}

${data.message ? `💬 *Additional Message:*\n${data.message}` : ''}

📱 Please confirm the appointment and provide estimated time of arrival.

Thank you!`;
}

// Send booking via Email
function sendEmail() {
  if (!currentBookingData) return;

  const data = currentBookingData;
  const subject = `Service Booking Request - ${data.service}`;
  const body = createEmailBody(data);
  const mailtoUrl = `mailto:${config.business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  
  window.open(mailtoUrl, '_blank');
  closeModal();
}

// Create email body
function createEmailBody(data) {
  const formattedDate = data.date ? new Date(data.date).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : 'Flexible';

  return `Dear ${config.business.name} Team,

I would like to book a service appointment with the following details:

CUSTOMER INFORMATION:
Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}

SERVICE DETAILS:
Service Required: ${data.service}
Preferred Date: ${formattedDate}
Preferred Time: ${data.time || 'Flexible'}

${data.message ? `ADDITIONAL MESSAGE:\n${data.message}\n\n` : ''}Please confirm the appointment and let me know the estimated time of arrival.

Looking forward to your prompt response.

Best regards,
${data.name}`;
}

// Reset form after successful submission
function resetForm() {
  document.getElementById('booking-form').reset();
  setupDateInput(); // Reset date to tomorrow
}

// Book specific service (called from service cards)
function bookService(serviceName) {
  document.getElementById('service').value = serviceName;
  scrollToSection('contact');
}

// Smooth scroll to section
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Toggle mobile menu (basic implementation)
function toggleMobileMenu() {
  const nav = document.querySelector('.nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
}

// Utility function to format phone number for display
function formatPhoneNumber(phone) {
  return phone.replace(/(\+91)(\d{5})(\d{5})/, '$1-$2-$3');
}

// Add loading state to buttons
function setButtonLoading(button, isLoading) {
  if (isLoading) {
    button.classList.add('loading');
    button.disabled = true;
  } else {
    button.classList.remove('loading');
    button.disabled = false;
  }
}

// Handle successful form submission with animation
function showSuccessMessage(message) {
  // Create a temporary success message
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.innerHTML = `
    <i class="fas fa-check-circle"></i>
    ${message}
  `;
  
  successDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-success);
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: var(--shadow-lg);
    z-index: 1001;
    transform: translateX(100%);
    transition: transform 0.3s ease-in-out;
  `;
  
  document.body.appendChild(successDiv);
  
  // Animate in
  setTimeout(() => {
    successDiv.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after 5 seconds
  setTimeout(() => {
    successDiv.style.transform = 'translateX(100%)';
    setTimeout(() => {
      document.body.removeChild(successDiv);
    }, 300);
  }, 5000);
}

// Initialize intersection observer for scroll animations (optional enhancement)
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  });

  // Observe elements for animation
  document.querySelectorAll('.service-card, .testimonial-card, .about-feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Call scroll animations after DOM is loaded (optional)
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(initScrollAnimations, 500);
});