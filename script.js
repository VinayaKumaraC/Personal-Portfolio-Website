// script.js

// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
    
    // --- Theme Toggle Code ---
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const toggleIcon = themeToggle.querySelector("i");

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        
        if (body.classList.contains("dark-mode")) {
            // If dark mode is on, show the moon icon
            toggleIcon.classList.remove('bx-sun');
            toggleIcon.classList.add('bx-moon');
        } else {
            // If dark mode is off, show the sun icon
            toggleIcon.classList.remove('bx-moon');
            toggleIcon.classList.add('bx-sun');
        }
    });

    
    // --- Hamburger Menu Code ---
    const menuIcon = document.getElementById("menu-icon");
    const navbar = document.querySelector(".navbar");

    menuIcon.addEventListener("click", () => {
        // Toggles the 'bx-x' (X icon) class and the 'active' class on the navbar
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });

    
    // --- Active Nav Link on Scroll Code ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav a');

    window.onscroll = () => {
        sections.forEach(sec => {
            let top = window.scrollY;
            let offset = sec.offsetTop - 150; // 150px offset for better timing
            let height = sec.offsetHeight;
            let id = sec.getAttribute('id');

            if (top >= offset && top < offset + height) {
                // Remove 'active' class from all links
                navLinks.forEach(links => {
                    links.classList.remove('active');
                });
                
                // Add 'active' class to the matching link
                // We use querySelector `[href*='...']` to match the link
                if(document.querySelector('header nav a[href*=' + id + ']')) {
                    document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
                }
            }
        });
        
        // --- Sticky Header & Close Menu on Scroll ---
        // This closes the mobile menu when you scroll
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    };
});