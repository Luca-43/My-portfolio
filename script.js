document.addEventListener("DOMContentLoaded", () => {
    // 1. Set current year in footer dynamically
    document.getElementById("year").textContent = new Date().getFullYear();

    // 2. Scroll Animations
    const animatedElements = document.querySelectorAll('.animate-fade-in, .animate-spring');
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    animatedElements.forEach(element => observer.observe(element));
});

// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Active Link highlighting on scroll
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// Typing Effect (Text shortened for better UX)
const text = "I am a passionate developer creating modern web experiences, a dedicated scriptwriter, and a creative thinker am  also good at graphic designing .";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing-text").textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 40);
    }
}
typeEffect();

// Form Submission
const form = document.getElementById("contact-form");

if(form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = form.querySelector("input[type='text']").value;
        const email = form.querySelector("input[type='email']").value;
        const message = form.querySelector("textarea").value;

        try {
            const response = await fetch("http://localhost:5000/send-email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, message })
            });

            const data = await response.json();
            alert("Message sent successfully!");
            form.reset();

        } catch (error) {
            alert("Error sending message. Is your backend running?");
        }
    });
}

// --- PROJECT CARDS CLICK HANDLERS ---
document.addEventListener("DOMContentLoaded", () => {
    const projectCards = document.querySelectorAll('.card');
    
    projectCards.forEach(card => {
        // Make the card clickable to show a modal or expand
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking on links
            if (e.target.tagName === 'A') return;
            
            // Get project info
            const projectTitle = card.querySelector('h3').textContent;
            const projectDesc = card.querySelector('.text-gray').textContent;
            const projectImg = card.querySelector('.project-img').src;
            
            // You can either:
            // 1. Show a modal with project details
            // 2. Open the Live View link
            // 3. Show a larger preview
            
            // For now, alert the user that they clicked on the project
            console.log(`Clicked on: ${projectTitle}`);
            
            // Example: Open Live View link if it's set (not YOUR_LIVE_LINK_HERE)
            const liveLink = card.querySelector('.btn-small');
            if (liveLink && !liveLink.href.includes('YOUR_LIVE_LINK_HERE')) {
                liveLink.click();
            }
        });
        
        // Add hover effect styling
        card.style.cursor = 'pointer';
    });
});

// --- NEW MODAL LOGIC FOR COMICS ---
document.addEventListener("DOMContentLoaded", () => {
    const comicCards = document.querySelectorAll('.comic-card');
    const modal = document.getElementById('script-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-btn');

    // Open Modal when clicking Read Script
    comicCards.forEach(card => {
        const readBtn = card.querySelector('.read-script-btn');
        const watchBtn = card.querySelector('.watch-btn');
        
        // Grab the hidden data from the HTML
        const titleText = card.querySelector('.comic-title').textContent;
        const scriptHTML = card.querySelector('.script-content').innerHTML;

        if (readBtn) {
            readBtn.addEventListener('click', () => {
                modalTitle.textContent = titleText;
                modalBody.innerHTML = scriptHTML;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Stop background scrolling
            });
        }

        if (watchBtn) {
            watchBtn.addEventListener('click', () => {
                alert(`Coming Soon! The visual adaptation for ${titleText} is currently in the works.`);
            });
        }
    });

    // Close Modal via X button
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    });

    // Close Modal by clicking outside the content box
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// --- UPGRADE 1: LIGHT/DARK MODE TOGGLE ---
const themeBtn = document.getElementById('theme-btn');
const body = document.body;

// Check if the user already chose light mode in a previous visit
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
    body.classList.add('light-mode');
    themeBtn.textContent = '🌙'; // Change icon to moon
}

themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    // Switch icon and save preference
    if (body.classList.contains('light-mode')) {
        themeBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        themeBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
});

// --- UPGRADE 3: VIDEO PLAY ON HOVER ---
const videoContainers = document.querySelectorAll('.video-container');

videoContainers.forEach(container => {
    const video = container.querySelector('.project-video');
    
    if (video) {
        // Play video when mouse enters the card
        container.addEventListener('mouseenter', () => {
            video.play();
        });
        
        // Pause and reset video when mouse leaves
        container.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0; // Resets to the beginning
        });
    }
});
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button');
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                alert("Thanks, Luca has received your message!");
                contactForm.reset();
            } else {
                alert("Oops! There was a problem submitting your form.");
            }
        } catch (error) {
            alert("Connection error. Please check your internet and try again.");
        } finally {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}
