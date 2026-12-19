const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
});

const contactForm = document.querySelector("#contact form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

contactForm.addEventListener("submit", function(event) {

    if (emailInput.value.trim() === "") {
        event.preventDefault();
        emailError.innerText = "Please enter your email!";
    }
    else if (!emailInput.checkValidity()) {
        event.preventDefault();
        emailError.innerText = "Please enter a valid email address!";
    }
    else {
    emailError.innerText = "";
    alert("Email is valid!");
}

});

const backToTopButton = document.getElementById("backToTop");

// Show button when user scrolls down
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }

});

// Scroll to top when button is clicked
backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});