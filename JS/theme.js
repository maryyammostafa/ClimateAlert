// Load saved theme early to prevent flashing wrong theme
if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
}