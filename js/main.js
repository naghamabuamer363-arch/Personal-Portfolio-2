
var scrollBtn = document.getElementById('scroll-to-top');
var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll(".nav-links a");
var items = document.querySelectorAll(".portfolio-item");
var buttons = document.getElementsByClassName("portfolio-filter");
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var prevtest = document.getElementById("prev-testimonial");
var nexttest = document.getElementById('next-testimonial');
var dots = document.querySelectorAll(".carousel-indicator");
var themeBtn = document.getElementById("theme-toggle-button");
var html = document.documentElement;
var settingsBtn = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");
var colorsGrid = document.getElementById('theme-colors-grid');
var fontOptions = document.querySelectorAll(".font-option");
var resetsettings = document.getElementById("reset-settings");
var index = 0;

themeBtn.addEventListener("click", function () {
    html.classList.toggle("dark");
});

//Settings Sidebar
settingsBtn.addEventListener('click', function () {
    sidebar.classList.remove("translate-x-full");

})
closeBtn.addEventListener('click', function () {
    sidebar.classList.add("translate-x-full");
})
resetsettings.addEventListener('click', function () {
    sidebar.classList.add("translate-x-full");
})

// Scroll functions (show button + active navbar)
window.onscroll = function () {
    showButton();
    activeNavbar();
};

// Scroll to Top Button
function showButton() {
    if (window.scrollY > 10000) {
        scrollBtn.classList.remove("opacity-0");
        scrollBtn.classList.remove("invisible");
    }
    else {
        scrollBtn.classList.add("opacity-0");
        scrollBtn.classList.add("invisible");
    }
}

// click to go 
scrollBtn.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Active Navbar
function activeNavbar() {
    var current = "";

    for (var i = 0; i < sections.length; i++) {
        if (window.scrollY >= sections[i].offsetTop) {
            current = sections[i].id;
        }
    }

    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");

        if (navLinks[i].getAttribute("href") === "#" + current) {
            navLinks[i].classList.add("active");
        }
    }
}

// Portfolio 
function filterPortfolio(event) {

    var filter = event.target.getAttribute("data-filter");

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove(
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white"
        );

        buttons[i].classList.add(
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300"
        );

    }
    var btn = event.currentTarget;

    btn.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300"
    );

    btn.classList.add(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
    );



    //فلترة
    for (var j = 0; j < items.length; j++) {

        var category = items[j].getAttribute("data-category");

        if (filter === "all" || filter === category) {
            items[j].style.display = "block";
        }
        else {
            items[j].style.display = "none";
        }
    }
}

for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', filterPortfolio);
}

// testimonials
function showCards() {
    for (let i = 0; i < cards.length; i++) {
        cards[i].style.display = "none";
    }


    for (let i = index; i < index + 3; i++) {
        if (cards[i]) {
            cards[i].style.display = "block";
        }
    }

    updateDots();
}

// next
nexttest.addEventListener("click", function () {
    index++;

    if (index > cards.length - 3) {
        index = 0;
    }

    showCards();
});

// prev
prevtest.addEventListener("click", function () {
    index--;

    if (index < 0) {
        index = cards.length - 3;
    }

    showCards();
});

for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener("click", function () {
        index = Number(this.getAttribute("data-index"));
        showCards();
    });
}
function updateDots() {

    for (let i = 0; i < dots.length; i++) {

        if (i === index) {
            dots[i].classList.add("bg-accent");
            dots[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
        } else {
            dots[i].classList.remove("bg-accent");
            dots[i].classList.add("bg-slate-400", "dark:bg-slate-600");
        }
    }
}
showCards();

//Colors
function Colors() {
    const colors = [
        "#6366f1",
        "#ec4899",
        "#10b981",
        "#f59e0b",
        "#ef4444",
        "#3b82f6"
    ];

    for (let i = 0; i < colors.length; i++) {
        const color = colors[i];

        const btn = document.createElement("button");

        btn.className =
            "w-12 h-12 rounded-circle border-2 border-white shadow cursor-pointer";

        btn.style.backgroundColor = color;

        btn.addEventListener("click", function () {
            document.documentElement.style.setProperty("--color-primary", color);
        });

        colorsGrid.appendChild(btn);
    }
}
Colors();
//Fonts
function fonts() {
    for (var i = 0; i < fontOptions.length; i++) {
        var btn = fontOptions[i];

        btn.addEventListener('click', function () {
            var font = this.getAttribute('data-font');

            var fontValue = "";

            if (font === "cairo") {
                fontValue = '"Cairo", sans-serif';
            }
            else if (font === "tajawal") {
                fontValue = '"Tajawal", sans-serif';
            }
            else if (font === "alexandria") {
                fontValue = '"Alexandria", sans-serif';
            }

            document.body.style.fontFamily = fontValue;
        });
    }
}
fonts();


