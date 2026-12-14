/* =========================================================
   script.js - shared by all three pages
   Part A: plain JavaScript   |   Part B: jQuery
   ========================================================= */

/* ---------------- Part A: JavaScript ---------------- */

// 1. Show a welcome message based on the time of day (Home page)
function showWelcomeMessage() {
    var messageBox = document.getElementById("welcomeMessage");
    if (!messageBox) return;

    var hour = new Date().getHours();
    var greeting;
    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 17) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }
    messageBox.textContent = greeting + "! Welcome to my portfolio.";
}

// 2. Print the resume using the browser's print dialog (Resume page)
function printResume() {
    window.print();
}

// 3. Highlight the navigation link of the page currently open
function highlightActiveLink() {
    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".nav-links a");
    for (var i = 0; i < links.length; i++) {
        if (links[i].getAttribute("href") === currentPage) {
            links[i].classList.add("active");
        }
    }
}

// 4. Fill in the current year (footer) and today's date (resume declaration)
function showDates() {
    var today = new Date();

    var yearSpans = document.querySelectorAll(".current-year");
    for (var i = 0; i < yearSpans.length; i++) {
        yearSpans[i].textContent = today.getFullYear();
    }

    var dateBox = document.getElementById("todayDate");
    if (dateBox) {
        var dd = String(today.getDate()).padStart(2, "0");
        var mm = String(today.getMonth() + 1).padStart(2, "0");
        dateBox.textContent = dd + "/" + mm + "/" + today.getFullYear();
    }
}

showWelcomeMessage();
highlightActiveLink();
showDates();


/* ---------------- Part B: jQuery ---------------- */

$(document).ready(function () {

    // 1. Fade the page content in when it loads
    $("main").css("opacity", 0).animate({ opacity: 1 }, 500);

    // 2. Mobile menu: show / hide the navigation links
    $(".menu-toggle").click(function () {
        $(".nav-links").slideToggle(250);
    });

    // Reset the menu when the screen becomes wide again
    $(window).resize(function () {
        if ($(window).width() > 768) {
            $(".nav-links").removeAttr("style");
        }
    });

    // 3. Show / hide a resume section when its heading is clicked
    function toggleSection($section) {
        $section.find(".section-body").slideToggle(300);
        $section.toggleClass("collapsed");
    }

    $(".resume-section h2").click(function () {
        toggleSection($(this).closest(".resume-section"));
    });

    // Allow keyboard users to toggle with Enter or Space
    $(".resume-section h2").keydown(function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleSection($(this).closest(".resume-section"));
        }
    });

    // 4. Collapse All / Expand All button
    $("#toggleAll").click(function () {
        var $button = $(this);
        if ($button.text() === "Collapse All") {
            $(".resume-section .section-body").slideUp(300);
            $(".resume-section").addClass("collapsed");
            $button.text("Expand All");
        } else {
            $(".resume-section .section-body").slideDown(300);
            $(".resume-section").removeClass("collapsed");
            $button.text("Collapse All");
        }
    });

    // 5. Print Resume button (calls the JavaScript function above)
    $("#printBtn").click(function () {
        printResume();
    });

    // 6. Smooth scrolling for the section links on the resume page
    $(".section-nav a").click(function (event) {
        event.preventDefault();
        var $target = $($(this).attr("href"));

        // Open the section first if it is hidden
        if ($target.hasClass("collapsed")) {
            toggleSection($target);
        }

        $("html, body").animate({ scrollTop: $target.offset().top - 80 }, 600);
    });

    // 7. "Back to top" button created with jQuery
    var $backToTop = $('<button id="backToTop" title="Back to top" aria-label="Back to top">&#8593;</button>');
    $("body").append($backToTop);

    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $backToTop.fadeIn(300);
        } else {
            $backToTop.fadeOut(300);
        }
    });

    $backToTop.click(function () {
        $("html, body").animate({ scrollTop: 0 }, 600);
    });
});
