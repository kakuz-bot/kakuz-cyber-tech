
"use strict";

// ==================================
// KAKUZ CYBER TECH CONFIGURATION
// ==================================
const WHATSAPP_NUMBER = "2348135044289";


// ==================================
// MOBILE NAVIGATION
// ==================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ==================================
// AUTOMATIC COPYRIGHT YEAR
// ==================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==================================
// WHATSAPP FLOATING BUTTON
// ==================================

const whatsappButton =
    document.getElementById("whatsappButton");

const generalMessage =
    "Hello KAKUZ CYBER TECH! I would like to make an enquiry about your services.";

whatsappButton.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generalMessage)}`;


// ==================================
// PRICING PLAN SELECTION
// ==================================

const planButtons =
    document.querySelectorAll(".price-btn");

const serviceSelect =
    document.getElementById("service");

planButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedPlan = button.dataset.plan;

        serviceSelect.value = "Website Design";

        document.getElementById("message").value =
            `Hello, I am interested in your ${selectedPlan} package. Please provide more details.`;

    });

});


// ==================================
// CONTACT FORM
// ==================================

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const service =
        document.getElementById("service").value;

    const message =
        document.getElementById("message").value.trim();


    // Check required fields

    if (!name || !email || !service || !message) {

        formMessage.textContent =
            "Please complete all fields.";

        formMessage.style.color = "red";

        return;
    }


    // Validate email

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "red";

        return;
    }


    // Create WhatsApp message

    const whatsappMessage = `
Hello KAKUZ CYBER TECH!

I would like to make an enquiry.

Name: ${name}

Email: ${email}

Service: ${service}

Project Details:
${message}
    `;


    // Generate WhatsApp link

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;


    // Show confirmation

    formMessage.textContent =
        "Your enquiry is ready. Opening WhatsApp...";

    formMessage.style.color = "green";


    // Open WhatsApp

    window.open(whatsappURL, "_blank");

});
