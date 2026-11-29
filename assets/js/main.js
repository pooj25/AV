/**
 * AV Fashion Boutique & Tailoring Website Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-xmark');
      } else {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
      }
    });

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
      });
    });
  }

  // --- 2. Header Shadow on Scroll ---
  const header = document.getElementById('mainHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('shadow-md');
    } else {
      header.classList.remove('shadow-md');
    }
  });

  // --- 3. Gallery Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active styling
      filterBtns.forEach(b => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden-item');
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.classList.add('hidden-item');
          }, 300);
        }
      });
    });
  });

  // --- 4. Interactive WhatsApp Booking Form ---
  const tailorBookingForm = document.getElementById('tailorBookingForm');
  if (tailorBookingForm) {
    // Set default date to today or tomorrow
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.min = new Date().toISOString().split('T')[0];
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }

    tailorBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const service = document.getElementById('serviceType').value;
      const date = document.getElementById('preferredDate').value;
      const notes = document.getElementById('custNotes').value.trim();
      
      const measureModeInput = document.querySelector('input[name="measureMode"]:checked');
      const measureMode = measureModeInput ? measureModeInput.value : 'கடைக்கு வருகிறேன்';

      // Build structured WhatsApp message
      let message = `*🌸 AV FASHION - NEW STITCHING INQUIRY 🌸*\n\n`;
      message += `👤 *வாடிக்கையாளர் பெயர்:* ${name}\n`;
      message += `📞 *மொபைல் எண்:* ${phone}\n`;
      message += `✂️ *தேவைப்படும் சேவை:* ${service}\n`;
      message += `📅 *தேவையான தேதி:* ${date || 'விரைவில்'}\n`;
      message += `📏 *அளவு விருப்பம்:* ${measureMode}\n`;
      if (notes) {
        message += `📝 *கூடுதல் விபரம்:* ${notes}\n`;
      }
      message += `\nஇந்த தையல் வேலைக்கான கட்டணம் மற்றும் விவரங்களை அறிய விரும்புகிறேன்.`;

      // Boutique WhatsApp Phone Number (Change to user's real number when provided)
      const boutiqueWhatsApp = '919876543210';
      const encodedMsg = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${boutiqueWhatsApp}?text=${encodedMsg}`;

      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');
    });
  }

  // --- 5. FAQ Accordion Toggle ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');

      // Close all others
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').classList.add('hidden');
      });

      // Toggle clicked
      if (!isActive) {
        item.classList.add('active');
        answer.classList.remove('hidden');
      }
    });
  });

  // --- 6. Active Navigation Link on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

});
