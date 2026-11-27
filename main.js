
document.addEventListener("DOMContentLoaded", function () {

    const content = document.querySelector(".content");
    const visual = document.querySelector(".visual");
    const features = document.querySelectorAll(".feature");

    // Animacioni i tekstit
    content.animate(
        [
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    );

    // Animacioni i fotografisë
    visual.animate(
        [
            { opacity: 0, transform: "translateX(30px)" },
            { opacity: 1, transform: "translateX(0)" }
        ],
        {
            duration: 1200,
            easing: "ease-out",
            fill: "forwards"
        }
    );

    // Shfaqja graduale e veçorive
    features.forEach(function (feature, index) {
        feature.animate(
            [
                { opacity: 0, transform: "translateY(10px)" },
                { opacity: 1, transform: "translateY(0)" }
            ],
            {
                duration: 600,
                delay: 500 + index * 200,
                easing: "ease-out",
                fill: "forwards"
            }
        );
    });

});
