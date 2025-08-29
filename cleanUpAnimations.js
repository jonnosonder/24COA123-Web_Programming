if (window.location.pathname.endsWith("enthub.php")) {
    const menuBar = new bootstrap.Collapse(document.getElementById("navbarNav"), { toggle: false });

    document.getElementById("scrollToHero").addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.innerWidth < 992) {
            menuBar.hide();
        }
    });
    
    document.getElementById("scrollToSpeicalistInfo").addEventListener("click", function() {
        document.getElementById("speicialitySection").scrollIntoView({behavior: "smooth", block: "center", inline: "center"});
        if (window.innerWidth < 992) {
            menuBar.hide();
        }
    });

    document.getElementById("scrollToLocationInfo").addEventListener("click", function() {
        document.getElementById("locationSection").scrollIntoView({behavior: "smooth", block: "center", inline: "center"});
        if (window.innerWidth < 992) {
            menuBar.hide();
        }
    });

    document.getElementById("scrollToReviews").addEventListener("click", function() {
        document.getElementById("doctorReviewSection").scrollIntoView({behavior: "smooth", block: "center", inline: "center"});
        if (window.innerWidth < 992) {
            menuBar.hide();
        }
    });

    document.getElementById("scrollToBooking").addEventListener("click", function() {
        document.getElementById("bookingSection").scrollIntoView({behavior: "smooth", block: "center", inline: "center"});
        if (window.innerWidth < 992) {
            menuBar.hide();
        }
    });
}