


/* PI220 MEDIA EXPLORER — SINGLE IMAGE CAROUSEL
   Image library restored from the original PI220 carousel source.
   Add or remove direct ImgBB image URLs in PI220_CAROUSEL_IMAGES below.
*/
(function () {
    "use strict";

    window.PI220_CAROUSEL_IMAGES = [

       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/c27168aecd9d8adf558346859b9891ae128c6dce/media/communications/PARALLEL%20INDUSTRIES%20220%20AA.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/808559f4ff6b85c761012643dc9b26426dbcb675/media/communications/PARALLEL%20INDUSTRIES%20220.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/1ff61477583d30540fd89f8261e1762c4df44133/media/communications/ONGOING.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/0889c9b0d42d1cb1e6050f918462c2369bd0c5101/media/communications/WORLD%20WAR%20III.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/cd72252c6a6bbd5da3f01fa189840fe71468edc2/media/communications/NUCLEAR%20ATTACK.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/0194d925729da4047feebb8f2a585e0189b5bae5/media/communications/KILL%20HER.png',
        
    ];

    var ROTATION_INTERVAL = 10000;
    var instances = [];

    function mount(container) {
        if (!container || container.getAttribute("data-carousel-ready") === "true") return;
        container.setAttribute("data-carousel-ready", "true");

        var images = window.PI220_CAROUSEL_IMAGES || [];
        var index = 0;
        var timer = null;
        var playing = true;
        var hovered = false;

        container.innerHTML =
            '<div class="pi220-carousel">' +
                '<div class="pi220-carousel-stage">' +
                    '<div class="pi220-carousel-empty">' +
                        '<span class="pi220-carousel-kicker">PARALLEL INDUSTRIES 220 / MEDIA</span>' +
                        '<strong>MEDIA EXPLORER</strong>' +
                        '<span>IMAGE LIBRARY READY</span>' +
                        '<small>Loading the PI220 visual archive...</small>' +
                    '</div>' +
                    '<img class="pi220-carousel-image" alt="Parallel Industries 220 visual" draggable="false">' +
                    '<div class="pi220-carousel-shade"></div>' +
                    '<div class="pi220-carousel-counter"></div>' +
                    '<button class="pi220-carousel-arrow previous" type="button" aria-label="Previous image" title="Previous image">‹</button>' +
                    '<button class="pi220-carousel-arrow next" type="button" aria-label="Next image" title="Next image">›</button>' +
                '</div>' +
                '<div class="pi220-carousel-toolbar">' +
                    '<div class="pi220-carousel-caption"><span class="pi220-carousel-live"></span><span class="pi220-carousel-status">CONNECTING TO IMAGE LIBRARY</span></div>' +
                    '<div class="pi220-carousel-actions">' +
                        '<button class="pi220-carousel-play" type="button">Ⅱ PAUSE</button>' +
                    '</div>' +
                '</div>' +
            '</div>';

        var stage = container.querySelector(".pi220-carousel-stage");
        var image = container.querySelector(".pi220-carousel-image");
        var empty = container.querySelector(".pi220-carousel-empty");
        var emptyTitle = empty.querySelector("strong");
        var emptyMessage = empty.querySelector("small");
        var counter = container.querySelector(".pi220-carousel-counter");
        var status = container.querySelector(".pi220-carousel-status");
        var playButton = container.querySelector(".pi220-carousel-play");

        function stopTimer() {
            if (timer !== null) {
                window.clearInterval(timer);
                timer = null;
            }
        }

        function startTimer() {
            stopTimer();
            if (playing && !hovered && images.length > 1) {
                timer = window.setInterval(function () {
                    show(index + 1);
                }, ROTATION_INTERVAL);
            }
        }

        function show(nextIndex) {
            if (!images.length) return;

            index = (nextIndex + images.length) % images.length;
            image.classList.remove("is-visible");

            image.onload = function () {
                empty.style.display = "none";
                image.classList.add("is-visible");
                status.textContent = "PI220 IMAGE LIBRARY / ACTIVE";
            };

            image.onerror = function () {
                image.classList.remove("is-visible");
                empty.style.display = "flex";
                emptyTitle.textContent = "IMAGE UNAVAILABLE";
                emptyMessage.textContent = "This archive link could not be loaded. Use NEXT to continue.";
                status.textContent = "IMAGE LOAD ERROR";
            };

            image.src = images[index];
            counter.textContent =
                String(index + 1).padStart(2, "0") + " / " +
                String(images.length).padStart(2, "0");

            startTimer();
        }

        if (!images.length) {
            image.style.display = "none";
            counter.style.display = "none";
            stage.querySelectorAll(".pi220-carousel-arrow").forEach(function (button) {
                button.disabled = true;
            });
            playButton.disabled = true;
            return;
        }

        stage.querySelector(".previous").addEventListener("click", function () {
            show(index - 1);
        });

        stage.querySelector(".next").addEventListener("click", function () {
            show(index + 1);
        });

        playButton.addEventListener("click", function () {
            playing = !playing;
            playButton.textContent = playing ? "Ⅱ PAUSE" : "▶ PLAY";
            startTimer();
        });

        container.addEventListener("mouseenter", function () {
            hovered = true;
            stopTimer();
        });

        container.addEventListener("mouseleave", function () {
            hovered = false;
            startTimer();
        });

        show(0);
        instances.push({
            stop: stopTimer,
            start: startTimer
        });
    }

    window.PI220Carousel = {
        mount: mount,
        rotationInterval: ROTATION_INTERVAL
    };
})();
