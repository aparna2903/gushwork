
// navbar and hero section

const container = document.getElementById('img-container');
const img = document.getElementById('hero-img');
const lens = document.getElementById('lens');
const result = document.getElementById('zoom-result');

container.addEventListener('mousemove', moveLens);
container.addEventListener('mouseenter', () => { lens.style.display = 'block'; result.style.display = 'block'; });
container.addEventListener('mouseleave', () => { lens.style.display = 'none'; result.style.display = 'none'; });

function moveLens(e) {
    const rect = container.getBoundingClientRect();
    let x = e.pageX - rect.left - window.pageXOffset - (lens.offsetWidth / 2);
    let y = e.pageY - rect.top - window.pageYOffset - (lens.offsetHeight / 2);

    // Bounds checking
    if (x > container.offsetWidth - lens.offsetWidth) x = container.offsetWidth - lens.offsetWidth;
    if (x < 0) x = 0;
    if (y > container.offsetHeight - lens.offsetHeight) y = container.offsetHeight - lens.offsetHeight;
    if (y < 0) y = 0;

    lens.style.left = x + 'px';
    lens.style.top = y + 'px';

    // Zoom result calculation
    const cx = result.offsetWidth / lens.offsetWidth;
    const cy = result.offsetHeight / lens.offsetHeight;
    
    result.style.backgroundImage = `url('${img.src}')`;
    result.style.backgroundSize = (img.width * cx) + "px " + (img.height * cy) + "px";
    result.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
}


// technical section

// Simple script to handle interaction feedback
        document.querySelector('.btn-download').addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                console.log('Initiating datasheet download...');
            }, 100);
        });

        
// Vanilla JavaScript for basic interactivity
        document.addEventListener('DOMContentLoaded', () => {
            const quoteBtn = document.getElementById('requestQuoteBtn');
            
            quoteBtn.addEventListener('click', () => {
                // In a real application, this would open a modal or scroll to a contact form
                alert('Thank you for your interest! A quote request form will open shortly.');
                console.log('Quote requested at:', new Date().toISOString());
            });
        });

// FAQ section

document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const answer = button.nextElementSibling;
        const isOpen = faqItem.classList.contains('active');

        // Close all other items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
            item.querySelector('.faq-answer').style.maxHeight = null;
            item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });

        // Toggle clicked item
        if (!isOpen) {
            faqItem.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px";
            button.setAttribute('aria-expanded', 'true');
        }
    });
});

// Initialize first item as open (matches design)
window.onload = () => {
    const firstItem = document.querySelector('.faq-item');
    const firstAnswer = firstItem.querySelector('.faq-answer');
    firstItem.classList.add('active');
    firstAnswer.style.maxHeight = firstAnswer.scrollHeight + "px";
};


// versatile section

document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    // Simple scroll behavior for vanilla JS carousel
    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: 400, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -400, behavior: 'smooth' });
    });

    // Optional: Add intersection observer for reveal animations
    const cards = document.querySelectorAll('.app-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "all 0.6s ease-out";
        observer.observe(card);
    });
});

// advance section
// Tab Switching Data
const processData = {
    'raw-material': {
        title: "High-Grade Raw Material Selection",
        desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness."
    },
    'extrusion': {
        title: "Precision Extrusion Process",
        desc: "High-torque extruders melt the HDPE pellets to create a uniform, high-density pipe structure."
    }
    // Add other steps here...
};

const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const data = processData[tab.dataset.target];
        if(data) {
            document.getElementById('content-title').innerText = data.title;
            document.getElementById('content-desc').innerText = data.desc;
        }
    });
});

// Image Zoom Logic
const advance_container = document.getElementById('zoom-container');
const advance_img = document.getElementById('process-img');
const advance_lens = document.getElementById('zoom-lens');

advance_container.addEventListener('mousemove', (e) => {
    advance_lens.style.display = 'block';
    const rect = advance_container.getBoundingClientRect();
    let x = e.clientX - rect.left - (advance_lens.offsetWidth / 2);
    let y = e.clientY - rect.top - (advance_lens.offsetHeight / 2);

    // Boundary check
    x = Math.max(0, Math.min(x, advance_container.offsetWidth - advance_lens.offsetWidth));
    y = Math.max(0, Math.min(y, advance_container.offsetHeight - advance_lens.offsetHeight));

    advance_lens.style.left = x + 'px';
    advance_lens.style.top = y + 'px';

    // Simple zoom effect by scaling image on hover
    advance_img.style.transformOrigin = `${(x + advance_lens.offsetWidth/2) / advance_container.offsetWidth * 100}% ${(y + advance_lens.offsetHeight/2) / advance_container.offsetHeight * 100}%`;
    advance_img.style.transform = "scale(1.8)";
});

advance_container.addEventListener('mouseleave', () => {
    advance_lens.style.display = 'none';
    advance_img.style.transform = "scale(1)";
});


// trust section 

// Simple drag-to-scroll functionality for the testimonial slider
        const slider = document.getElementById('slider');
        let isDown = false;
        let startX;
        let scrollLeft;

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.style.cursor = 'grabbing';
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.style.cursor = 'grab';
        });
        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.style.cursor = 'grab';
        });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; 
            slider.scrollLeft = scrollLeft - walk;
        });
    

        // portfolio section

        document.querySelectorAll('.zoom-container').forEach(container => {
    const img = container.querySelector('.zoom-target');
    const lens = container.querySelector('.zoom-lens');

    container.addEventListener('mousemove', (e) => {
        lens.style.display = 'block';
        img.style.transform = 'scale(2)'; // Zoom magnification

        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate lens position
        let lensX = x - lens.offsetWidth / 2;
        let lensY = y - lens.offsetHeight / 2;

        // Keep lens within bounds
        lensX = Math.max(0, Math.min(lensX, rect.width - lens.offsetWidth));
        lensY = Math.max(0, Math.min(lensY, rect.height - lens.offsetHeight));

        lens.style.left = `${lensX}px`;
        lens.style.top = `${lensY}px`;

        // Pan the image relative to mouse position
        const moveX = (x / rect.width) * 100;
        const moveY = (y / rect.height) * 100;
        img.style.transformOrigin = `${moveX}% ${moveY}%`;
    });

    container.addEventListener('mouseleave', () => {
        lens.style.display = 'none';
        img.style.transform = 'scale(1)';
        img.style.transformOrigin = 'center center';
    });
});

// transform section 

document.getElementById('transformForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('.btn-submit');
            const originalText = btn.innerText;
            
            // UI Feedback
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you! Your quote request has been sent.');
                btn.innerText = originalText;
                btn.disabled = false;
                this.reset();
            }, 1500);
        });