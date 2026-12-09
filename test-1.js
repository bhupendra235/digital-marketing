function closePopup() {
    document.getElementById("popup").style.display = "none";
}

const hour = new Date().getHours();

// Change offer timing here
// 8 PM (20) to 11 PM (23)

if (hour >= 20 && hour <= 23) {

    document.getElementById("offerText").innerHTML = "🌙 Night Offer: Buy 2 Get 1 FREE";

    setTimeout(function () {

        document.getElementById("popup").style.display = "flex";

    }, 2000);

}
else {

    document.getElementById("offerText").innerHTML = "☕ Fresh Tea & Coffee Available";

}

// Smooth Scroll

document.querySelectorAll("a[href^='#']").forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });

    });

});