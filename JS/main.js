// Set correct icon on page load
updateIcon();

// Toggle dark/light mode
$(".toggler").on("click", function () {
    $("html").toggleClass("dark");
    if ($("html").hasClass("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
    updateIcon();
});

// Add class to navbar when user scrolls down
$(window).scroll(function () { 
    if($(window).scrollTop() > 80){
        $("nav").addClass("scrolled");
    }
    else{
        $("nav").removeClass("scrolled");
    }
});

// Loading Screen
$(document).ready(function () {
    setTimeout(function () {
        $(".loading").fadeOut(1000, function () {
            $(this).addClass("d-none");
        });
    }, 1000);
});