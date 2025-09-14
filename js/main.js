// ===== GESTION DU THÈME =====
class ThemeManager {
    constructor() {
        this.themeToggleBtn = document.getElementById('theme-toggle');
        this.themeIcon = this.themeToggleBtn.querySelector('i');
        this.prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
        this.init();
    }
    
    init() {
        // Vérifier le thème système ou le localStorage
        const currentTheme = localStorage.getItem('theme') || 
                            (this.prefersDarkScheme.matches ? 'dark' : 'light');
        
        // Appliquer le thème au chargement
        if (currentTheme === 'dark') {
            this.enableDarkMode();
        }
        
        // Écouter le clic sur le bouton de bascule
        this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }
    
    toggleTheme() {
        const theme = document.documentElement.getAttribute('data-theme');
        
        if (theme === 'dark') {
            this.disableDarkMode();
        } else {
            this.enableDarkMode();
        }
    }
    
    enableDarkMode() {
        document.documentElement.setAttribute('data-theme', 'dark');
        this.themeIcon.classList.remove('fa-moon');
        this.themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    }
    
    disableDarkMode() {
        document.documentElement.removeAttribute('data-theme');
        this.themeIcon.classList.remove('fa-sun');
        this.themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
}

// ===== GESTION DE LA NAVIGATION MOBILE =====
class NavigationManager {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }
    
    init() {
        this.hamburger.addEventListener('click', () => this.toggleMenu());
        
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
    }
    
    toggleMenu() {
        this.navMenu.classList.toggle('active');
    }
    
    closeMenu() {
        this.navMenu.classList.remove('active');
    }
}

// ===== GESTION DU DROPDOWN PROFIL =====
class ProfileDropdownManager {
    constructor() {
        this.profileDropdown = document.querySelector('.profile-dropdown');
        this.dropdownMenu = this.profileDropdown.querySelector('.dropdown-menu');
        this.init();
    }
    
    init() {
        // Toggle dropdown on click (for mobile)
        if (window.innerWidth <= 768) {
            this.profileDropdown.addEventListener('click', (e) => {
                if (e.target.closest('.profile-trigger')) {
                    this.toggleDropdown();
                    e.preventDefault();
                }
            });
        }
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.profileDropdown.contains(e.target)) {
                this.closeDropdown();
            }
        });
    }
    
    toggleDropdown() {
        if (this.dropdownMenu.style.display === 'block') {
            this.closeDropdown();
        } else {
            this.openDropdown();
        }
    }
    
    openDropdown() {
        this.dropdownMenu.style.display = 'block';
    }
    
    closeDropdown() {
        if (window.innerWidth <= 768) {
            this.dropdownMenu.style.display = 'none';
        }
    }
}

// ===== GESTION DE L'EMPLOI DU TEMPS =====
class ScheduleManager {
    constructor() {
        this.scheduleBtns = document.querySelectorAll('.schedule-btn');
        this.daySchedules = document.querySelectorAll('.day-schedule');
        this.init();
    }
    
    init() {
        this.scheduleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const day = btn.getAttribute('data-day');
                this.showDaySchedule(day);
            });
        });
    }
    
    showDaySchedule(day) {
        // Remove active class from all buttons and schedules
        this.scheduleBtns.forEach(btn => btn.classList.remove('active'));
        this.daySchedules.forEach(schedule => schedule.classList.remove('active'));
        
        // Add active class to clicked button and corresponding schedule
        const activeBtn = document.querySelector(`.schedule-btn[data-day="${day}"]`);
        const activeSchedule = document.getElementById(day);
        
        if (activeBtn && activeSchedule) {
            activeBtn.classList.add('active');
            activeSchedule.classList.add('active');
        }
    }
}

// ===== GESTION DE LA LIGHTBOX =====
class LightboxManager {
    constructor() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImg = document.getElementById('lightbox-img');
        this.lightboxCaption = document.getElementById('lightbox-caption');
        this.lightboxClose = document.getElementById('lightbox-close');
        this.lightboxPrev = document.getElementById('lightbox-prev');
        this.lightboxNext = document.getElementById('lightbox-next');
        this.images = [];
        this.currentImageIndex = 0;
        this.init();
    }
    
    init() {
        // Get all clickable images
        this.images = Array.from(document.querySelectorAll('.clickable-image'));
        
        // Add click event to all images
        this.images.forEach((img, index) => {
            img.addEventListener('click', () => {
                this.openLightbox(index);
            });
        });
        
        // Add event listeners to lightbox controls
        this.lightboxClose.addEventListener('click', () => this.closeLightbox());
        this.lightboxPrev.addEventListener('click', () => this.showPrevImage());
        this.lightboxNext.addEventListener('click', () => this.showNextImage());
        
        // Close lightbox when clicking outside the image
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.lightbox.classList.contains('active')) {
                if (e.key === 'Escape') this.closeLightbox();
                if (e.key === 'ArrowLeft') this.showPrevImage();
                if (e.key === 'ArrowRight') this.showNextImage();
            }
        });
    }
    
    openLightbox(index) {
        this.currentImageIndex = index;
        const img = this.images[index];
        this.lightboxImg.src = img.src;
        this.lightboxCaption.textContent = img.alt;
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Enable scrolling
    }
    
    showPrevImage() {
        this.currentImageIndex = (this.currentImageIndex - 1 + this.images.length) % this.images.length;
        this.updateLightboxImage();
    }
    
    showNextImage() {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
        this.updateLightboxImage();
    }
    
    updateLightboxImage() {
        const img = this.images[this.currentImageIndex];
        this.lightboxImg.src = img.src;
        this.lightboxCaption.textContent = img.alt;
    }
}

// ===== INITIALISATION DE L'APPLICATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all managers
    new ThemeManager();
    new NavigationManager();
    new ProfileDropdownManager();
    new ScheduleManager();
    new LightboxManager();
    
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
});