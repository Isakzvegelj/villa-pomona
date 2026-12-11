document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initNavigation();
    initScrollAnimations();
    initMobileNav();
    initSmoothScroll();
    initParallax();
    initFooterYear();
    initMapLoad();
    initRoomBooking();
    initPhoneProtection();
    initBookingFrameTitles();
});

function initDarkMode() {
    var toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    var saved; try { saved = localStorage.getItem('theme'); } catch (_) {}
    if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    toggle.addEventListener('click', function() {
        var current = document.documentElement.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (_) {}
    });
}

function initFooterYear() {
    var yearEl = document.getElementById('footerYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

function initNavigation() {
    var nav = document.getElementById('nav');
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }, { passive: true });
}

function initMobileNav() {
    var toggle = document.getElementById('navToggle');
    var links = document.getElementById('navLinks');
    if (!toggle || !links) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function() {
        var isActive = toggle.classList.toggle('active');
        links.classList.toggle('active');
        toggle.setAttribute('aria-expanded', isActive);
    });
    var linkAnchors = links.querySelectorAll('a');
    for (var i = 0; i < linkAnchors.length; i++) {
        linkAnchors[i].addEventListener('click', function() {
            toggle.classList.remove('active');
            links.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        });
    }
    document.addEventListener('click', function(e) {
        if (!toggle.contains(e.target) && !links.contains(e.target)) {
            toggle.classList.remove('active');
            links.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        }
    });
}

function initScrollAnimations() {
    var selectors = ['.about-text', '.about-image', '.suite-card', '.amenity-card', '.testimonial-card', '.contact-info', '.contact-form-wrapper', '.section-header', '.gallery-item', '.availability-card'];
    for (var s = 0; s < selectors.length; s++) {
        var elements = document.querySelectorAll(selectors[s]);
        for (var i = 0; i < elements.length; i++) {
            elements[i].classList.add('reveal');
            elements[i].style.transitionDelay = (i * 0.1) + 's';
        }
    }
    var observer = new IntersectionObserver(function(entries) {
        for (var e = 0; e < entries.length; e++) {
            if (entries[e].isIntersecting) {
                entries[e].target.classList.add('visible');
            }
        }
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    var reveals = document.querySelectorAll('.reveal');
    for (var r = 0; r < reveals.length; r++) {
        observer.observe(reveals[r]);
    }
}

function initSmoothScroll() {
    var anchors = document.querySelectorAll('a[href^="#"]:not([data-book-room])');
    for (var i = 0; i < anchors.length; i++) {
        anchors[i].addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                var navHeight = document.getElementById('nav').offsetHeight;
                var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({ top: targetPosition, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
            }
        });
    }
}

function initParallax() {
    var hero = document.querySelector('.hero-content');
    if (!hero) return;
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    window.addEventListener('scroll', function() {
        var scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            hero.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
            hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
        }
    }, { passive: true });
}

// Use only the four links matched to this page's room calendars. Bentral's
// own selector stays available for changing room or adding a second unit.
function initRoomBooking() {
    var section = document.getElementById('book');
    var frame = document.querySelector('#bentralBooking iframe');
    var fallback = document.querySelector('.booking-open');
    var heading = document.getElementById('bookingHeading');
    if (!section || !frame || !fallback || !heading) return;
    var links = new Map();
    section.querySelectorAll('.booking-rooms a').forEach(function(link) {
        links.set(link.dataset.bookRoom, link.href);
    });

    // Each unit generates a different resize identifier. Accept height only
    // from the active provider window, including after a room change.
    window.addEventListener('message', function(event) {
        if (event.origin !== 'https://www.bentral.com' || event.source !== frame.contentWindow ||
            typeof event.data !== 'string') return;
        var match = /^[a-f0-9]{32}_(\d{1,5})$/.exec(event.data);
        if (match && +match[1] > 0 && +match[1] < 12000) {
            frame.style.height = (+match[1] + 30) + 'px';
        }
    });
    // The provider owns the form state. A shortcut reloads it, including
    // when the guest changed the room using the provider's own selector.
    var interacted = false;
    function rememberFocus() {
        if (document.activeElement === frame) interacted = true;
    }
    window.addEventListener('blur', function() {
        rememberFocus();
        window.setTimeout(rememberFocus, 0);
    });
    function openRoom(key) {
        var url = links.get(key);
        if (!url) return false;
        if (!interacted && frame.src === url) return true;
        if (interacted) {
            var messages = {
                en: 'This shortcut clears the booking form. To keep your dates, select a room inside the form. Start over?',
                sl: 'Ta povezava izbriše vnesene podatke. Če želite obdržati datume, izberite sobo v obrazcu. Želite začeti znova?',
                de: 'Dieser Link setzt das Buchungsformular zurück. Wählen Sie das Zimmer im Formular aus, um Ihre Reisedaten zu behalten. Neu beginnen?'
            };
            if (!window.confirm(messages[document.documentElement.lang] || messages.en)) return false;
        }
        interacted = false;
        var next = frame.cloneNode(false);
        next.src = url;
        next.loading = 'eager';
        frame.replaceWith(next);
        frame = next;
        fallback.href = url;
        return true;
    }
    openRoom(new URLSearchParams(location.search).get('room'));
    document.querySelectorAll('a[data-book-room]').forEach(function(link) {
        link.addEventListener('click', function(event) {
            if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            if (!links.has(link.dataset.bookRoom)) return;
            event.preventDefault();
            if (!openRoom(link.dataset.bookRoom)) return;
            heading.focus({preventScroll:true});
            heading.scrollIntoView({block:'start'});
        });
    });
    var floating = document.querySelector('.mobile-booking-cta');
    if (floating && 'IntersectionObserver' in window) {
        new IntersectionObserver(function(entries) {
            floating.classList.toggle('form-visible', entries[0].isIntersecting);
        }, {rootMargin:'-80px 0px -74px'}).observe(section);
    }
}

function initPhoneProtection() {
    // Phone number reveal: mask the number in visible text, reveal on click
    document.querySelectorAll('.phone-protected').forEach(function(el) {
        el.addEventListener('click', function(e) {
            var phone = this.getAttribute('data-phone');
            if (!phone) return;
            if (this.tagName === 'A') e.preventDefault();
            this.textContent = phone;
            // Also fix the tel: href on <a> elements so calling works
            if (this.tagName === 'A' && this.getAttribute('href') && this.getAttribute('href').indexOf('tel:') === 0) {
                var raw = phone.replace(/[^+\d]/g, '');
                this.setAttribute('href', 'tel:' + raw);
            }
            this.removeAttribute('data-phone');
            this.classList.remove('phone-protected');
        });
    });
    // WhatsApp link protection: construct URL from data attr on click
    document.querySelectorAll('.wa-protected').forEach(function(el) {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            var wa = this.getAttribute('data-wa');
            if (wa) window.location.href = 'https://wa.me/' + wa;
        });
    });
}

function initMapLoad() {
    var loadBtn = document.getElementById('loadMapBtn');
    var mapContainer = document.getElementById('mapContainer');
    var mapTrigger = document.getElementById('mapTrigger');
    if (!loadBtn || !mapContainer || !mapTrigger) return;
    loadBtn.addEventListener('click', function() {
        var iframe = document.createElement('iframe');
        iframe.className = 'map-iframe';
        iframe.src = 'https://maps.google.com/maps?q=Crtomirova+ulica+2,+Bled&output=embed';
        iframe.title = 'Map of Villa Pomona location in Bled';
        iframe.allow = 'fullscreen';
        iframe.loading = 'lazy';
        mapContainer.innerHTML = '';
        mapContainer.appendChild(iframe);
    });
}

window.addEventListener('load', function() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
        var rect = reveals[i].getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
            reveals[i].classList.add('visible');
        }
    }
});

(function(){
    var items = document.querySelectorAll('.gallery-item');
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImage');
    var lightboxCaption = document.getElementById('lightboxCaption');
    var lightboxCounter = document.getElementById('lightboxCounter');
    var currentIndex = 0;
    var totalItems = items.length;
    var images = [];
    var lastFocused = null;
    items.forEach(function(item, i){
        var img = item.querySelector('img');
        var label = item.querySelector('.gallery-label');
        images.push({src: img.src, alt: img.alt, label: label ? label.textContent : ''});
    });
    function openLightbox(index) {
        lastFocused = document.activeElement;
        currentIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        document.getElementById('lightboxClose').focus();
    }
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        if (lastFocused) { lastFocused.focus(); lastFocused = null; }
    }
    function updateLightbox() {
        var img = images[currentIndex];
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = img.label;
        lightboxCounter.textContent = (currentIndex + 1) + ' / ' + totalItems;
    }
    function nextImage() { currentIndex = (currentIndex + 1) % totalItems; updateLightbox(); }
    function prevImage() { currentIndex = (currentIndex - 1 + totalItems) % totalItems; updateLightbox(); }
    items.forEach(function(item, i) {
        item.addEventListener('click', function() { openLightbox(i); });
    });
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxNext').addEventListener('click', function(e) { e.stopPropagation(); nextImage(); });
    document.getElementById('lightboxPrev').addEventListener('click', function(e) { e.stopPropagation(); prevImage(); });
    lightbox.addEventListener('click', function(e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });
    var touchStartX = 0;
    lightbox.addEventListener('touchstart', function(e) { touchStartX = e.changedTouches[0].screenX; }, {passive: true});
    lightbox.addEventListener('touchend', function(e) {
        var diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) nextImage();
            else prevImage();
        }
    }, {passive: true});
})();

// Label provider frames from their surrounding room or section heading.
function initBookingFrameTitles() {
    document.querySelectorAll('.bentral-widget').forEach(function(widget) {
        function labelFrames() {
            var card = widget.closest('.availability-card');
            var heading = card && card.querySelector('h3');
            var title = heading ? 'Availability for ' + heading.textContent.trim()
                : widget.id === 'bentralBooking' ? 'Villa Pomona booking form'
                : 'Villa Pomona prices and services';
            widget.querySelectorAll('iframe:not([title])').forEach(function(frame) {
                frame.title = title;
            });
        }
        labelFrames();
        new MutationObserver(labelFrames).observe(widget, {childList: true, subtree: true});
    });
}

// Keep the room calendars compact while retaining native keyboard disclosures.
document.querySelectorAll('details.availability-card').forEach(function(card) {
    card.addEventListener('toggle', function() {
        if (!card.open) return;
        document.querySelectorAll('details.availability-card').forEach(function(other) {
            if (other !== card) other.open = false;
        });
    });
});
