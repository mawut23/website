
/* =================================
   MAWUT CHARACTER BANANA WEBSITE
   JAVASCRIPT
================================= */


/* SHOW ONE PAGE AT A TIME */

function showPage(pageId, button) {

    // Find all website pages
    const pages = document.querySelectorAll(".page");

    // Find all navigation buttons
    const buttons = document.querySelectorAll("nav button");

    // Hide all pages
    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    // Remove active button colour
    buttons.forEach(function (btn) {
        btn.classList.remove("active");
    });

    // Display selected page
    document.getElementById(pageId).classList.add("active");

    // Highlight selected button
    button.classList.add("active");

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* DESIGN INQUIRY FORM */

const designForm = document.getElementById("designForm");

designForm.addEventListener("submit", function (event) {

    // Stop page refreshing
    event.preventDefault();

    // Collect visitor information
    const name = document.getElementById("visitor").value;

    const location = document.getElementById("location").value;

    const service = document.getElementById("service").value;

    // Display success message
    document.getElementById("success").textContent =
        "SUCCESS! Welcome " + name +
        "! Your inquiry for " + service +
        " from " + location + " has been received.";

    // Clear form
    designForm.reset();

});
