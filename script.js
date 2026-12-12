
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // Screenshot image preview
    const screenshots = document.querySelectorAll(".screenshots img");

    const lightbox = document.createElement("div");

    lightbox.id = "image-lightbox";

    lightbox.innerHTML = `
        <button id="close-lightbox" aria-label="Close">&times;</button>
        <img id="preview-image" src="" alt="Screenshot Preview">
    `;

    document.body.appendChild(lightbox);

    const previewImage = document.getElementById("preview-image");
    const closeButton = document.getElementById("close-lightbox");

    screenshots.forEach(image => {

        image.style.cursor = "zoom-in";

        image.addEventListener("click", function () {

            previewImage.src = this.src;
            previewImage.alt = this.alt;

            lightbox.classList.add("active");

        });

    });


    // Close image preview
    closeButton.addEventListener("click", function () {
        lightbox.classList.remove("active");
    });

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            lightbox.classList.remove("active");
        }

    });


    // Escape key closes preview
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            lightbox.classList.remove("active");
        }

    });


    // APK download button
    const downloadButton = document.querySelector(".download-btn");

    if (downloadButton) {

        downloadButton.addEventListener("click", function (event) {

            if (!downloadButton.dataset.apkReady) {

                event.preventDefault();

                alert(
                    "SA Convertor APK will be available here soon!"
                );

            }

        });

    }


    console.log("SA Convertor Website Loaded Successfully!");

});
