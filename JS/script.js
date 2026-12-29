
// Show sections when they appear on screen

const sections = document.querySelectorAll(".content-section");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-section");
        }
    });
});

sections.forEach(function(section) {
    observer.observe(section);
});


// Select favorite cards

const cards = document.querySelectorAll(".favorite-card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        card.classList.toggle("selected-card");
    });
});


// Update footer year

const year = document.querySelector("footer p:last-child");

year.textContent = "© " + new Date().getFullYear() + " Dilber Nergiz";
