// ===== Hamburger Menu Toggle =====
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
});

// ===== Smooth Scroll to Section =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== Form Submission =====
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    
    // Show success message
    showNotification('تم إرسال الرسالة بنجاح! سنتواصل معك قريباً', 'success');
    
    // Reset form
    form.reset();
}

// ===== Notification System =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add CSS for notification
    addNotificationStyles();
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== Add Notification Styles =====
function addNotificationStyles() {
    if (document.getElementById('notification-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            left: 20px;
            background: #2d2d2d;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            z-index: 9999;
            opacity: 0;
            transform: translateX(-400px);
            transition: all 0.3s ease;
            max-width: 400px;
            border-left: 4px solid #FF6B35;
        }

        .notification.show {
            opacity: 1;
            transform: translateX(0);
        }

        .notification-content {
            display: flex;
            align-items: center;
            gap: 15px;
            font-size: 1rem;
            color: #F5F5F5;
        }

        .notification-content i {
            font-size: 1.5rem;
        }

        .notification-success {
            border-left: 4px solid #10B981;
        }

        .notification-success .notification-content i {
            color: #10B981;
        }

        .notification-error {
            border-left: 4px solid #EF4444;
        }

        .notification-error .notification-content i {
            color: #EF4444;
        }

        .notification-info {
            border-left: 4px solid #00D4FF;
        }

        .notification-info .notification-content i {
            color: #00D4FF;
        }

        @media (max-width: 480px) {
            .notification {
                left: 10px;
                right: 10px;
                max-width: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== Initialize Map =====
let map;
function initializeMap() {
    // Create map centered on Saudi Arabia
    map = L.map('map').setView([24.7136, 46.6753], 6);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        style: 'mapbox://styles/mapbox/dark-v11'
    }).addTo(map);

    // Add custom style for dark theme
    const style = document.createElement('style');
    style.textContent = `
        .leaflet-container {
            background-color: #1a1a1a !important;
        }
        .leaflet-tile {
            filter: invert(0.9) hue-rotate(180deg);
        }
    `;
    document.head.appendChild(style);

    // Add some markers for example
    const markers = [
        { lat: 24.7136, lng: 46.6753, name: 'الرياض' },
        { lat: 21.5433, lng: 39.1728, name: 'جدة' },
        { lat: 26.1410, lng: 50.1957, name: 'الدمام' }
    ];

    markers.forEach(marker => {
        L.circleMarker([marker.lat, marker.lng], {
            radius: 8,
            fillColor: '#FF6B35',
            color: '#FFF',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).bindPopup(`<div style="color: #1a1a1a; text-align: center;"><strong>${marker.name}</strong></div>`).addTo(map);
    });

    // Add click event to add new markers
    map.on('click', function(e) {
        const marker = L.circleMarker(e.latlng, {
            radius: 8,
            fillColor: '#00D4FF',
            color: '#FFF',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).bindPopup('موقع جديد').addTo(map);
        showNotification('تم إضافة موقع جديد بنجاح!', 'success');
    });
}

// Initialize map when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Wait for Leaflet to load
    if (typeof L !== 'undefined') {
        setTimeout(initializeMap, 100);
    }
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature cards and other elements
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.feature-card, .info-item, .about-text').forEach(el => {
        observer.observe(el);
    });
});

// ===== Active Navigation Link =====
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== Add Animation Classes =====
const style = document.createElement('style');
style.textContent = `
    .feature-card,
    .info-item,
    .about-text {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }

    .feature-card.animate,
    .info-item.animate,
    .about-text.animate {
        opacity: 1;
        transform: translateY(0);
    }

    .nav-links a.active {
        color: #FF6B35;
    }
`;
document.head.appendChild(style);