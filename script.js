document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const menuIcon = document.getElementById('menuIcon');
    const navLinks = document.getElementById('navLinks');

    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked (on mobile)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }
        });
    });


    // --- 2. Image Lightbox/Modal Functionality ---
    const portfolioItems = document.querySelectorAll('.portfolio-item img');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close-btn');

    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            // Get the large image path from the data attribute
            const fullImagePath = this.getAttribute('data-full-image');
            
            modalImage.src = fullImagePath;
            modal.style.display = "block";
        });
    });

    // Close modal when the 'x' is clicked
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }

    // Close modal when the user clicks anywhere outside of the modal image
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // Close modal when the 'Escape' key is pressed
    document.addEventListener('keydown', function(event) {
        if (event.key === "Escape" && modal.style.display === "block") {
            modal.style.display = "none";
        }
    });


    // --- 3. Simple Form Submission Simulation ---
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop the form from actually submitting/reloading the page

        // Simulate a successful submission
        formMessage.textContent = 'Thank you! Your inquiry has been sent successfully. We will contact you within 24 hours.';
        formMessage.style.color = '#28a745'; // Green for success
        contactForm.reset(); // Clear the form fields

        // Clear message after a few seconds
        setTimeout(() => {
            formMessage.textContent = '';
        }, 5000);
    });

});


