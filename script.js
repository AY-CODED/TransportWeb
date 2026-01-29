document.addEventListener('DOMContentLoaded', () => {
    /* =========================================
       1. Mobile Menu Toggle
       ========================================= */
    const mobileMenu = document.getElementById('mobile-menu');
    const navbar = document.querySelector('.navbar');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navbar.classList.toggle('active');
        });
    }

    // Close mobile menu when a link is clicked
    const navLinks = document.querySelectorAll('.navbar ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navbar.classList.remove('active');
        });
    });

    /* =========================================
       2. Tracking System Simulation
       ========================================= */
    const trackingForm = document.getElementById('tracking-form');
    const trackingResult = document.getElementById('tracking-result');

    if (trackingForm) {
        trackingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const trackingId = document.getElementById('tracking-id').value.trim();

            if (trackingId === "") {
                alert("Please enter a tracking ID.");
                return;
            }

            // Simulate loading
            trackingResult.style.display = 'block';
            trackingResult.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Searching for shipment...</p>';
            trackingResult.className = 'tracking-result'; // Reset classes

            setTimeout(() => {
                // Simulate logic: If ID starts with 'ERR', show error. Else show success.
                // In a real app, this would fetch data from a server.

                if (trackingId.toUpperCase().startsWith('ERR')) {
                    trackingResult.innerHTML = `
                        <h3><i class="fas fa-exclamation-circle"></i> Shipment Not Found</h3>
                        <p>We could not find any shipment with ID: <strong id="error-tracking-id"></strong>. Please check and try again.</p>
                    `;
                    document.getElementById('error-tracking-id').textContent = trackingId;
                    trackingResult.classList.add('tracking-error');
                } else {
                    // Generate random current location for demo
                    const locations = ["New York, USA", "Berlin, Germany", "Tokyo, Japan", "London, UK", "In Transit - Atlantic Ocean"];
                    const randomLoc = locations[Math.floor(Math.random() * locations.length)];
                    const status = ["In Transit", "Arrived at Facility", "Out for Delivery", "Delivered"][Math.floor(Math.random() * 4)];

                    trackingResult.innerHTML = `
                        <h3><i class="fas fa-check-circle"></i> Shipment Status</h3>
                        <p><strong>ID:</strong> <span id="success-tracking-id"></span></p>
                        <p><strong>Status:</strong> ${status}</p>
                        <p><strong>Current Location:</strong> ${randomLoc}</p>
                        <p><strong>Estimated Delivery:</strong> Within 2-3 business days</p>
                    `;
                    document.getElementById('success-tracking-id').textContent = trackingId;
                    trackingResult.classList.add('tracking-success');
                }
            }, 1500); // 1.5 second delay
        });
    }

    /* =========================================
       3. Contact Form Handling
       ========================================= */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Basic validation is handled by HTML 'required' attributes
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            // Simulate form submission
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.innerText;

            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert(`Thank you, ${name}! Your request has been sent successfully. We will contact you at ${email} shortly.`);
                contactForm.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    /* =========================================
       4. Header Scroll Effect (Optional Polish)
       ========================================= */
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
        } else {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        }
    });
});
