


/* PI220 MEDIA EXPLORER — SINGLE IMAGE CAROUSEL
   Image library restored from the original PI220 carousel source.
   Add or remove direct ImgBB image URLs in PI220_CAROUSEL_IMAGES below.
*/
(function () {
    "use strict";

    window.PI220_CAROUSEL_IMAGES = [


       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/3885959162cf8198765dcaeb2cdee85da9cd9186/media/visual/PROF%20DSC%20JESSE%20JESSEN%20TODAY.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/a314b323a871c2e5171cb75b5f1366378ca6d533/media/temporal/QUALIFICATION%20TEST.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/5bfc6637facb97980a0ff7c41cada8bfdfe8720f/media/visual/DAY-Z.jpg',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/24acd3c44d61a4f3e575c2d464e06de48e2698cd/media/temporal/LEGAL%20EXECUTIONS%20-%20MASS%20EXECUTION%20SENTENCE.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/bee2eccc12d125f99c5be2e1c6a252746beedc03/media/temporal/PARALLEL%20INDUSTRIES%20220.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/f9456f4caf2e8e0c0e4504e5384dfbdd8386bb77/media/temporal/LOCAL%20INFERENCE.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/ea56cdbab4187fb487e51808ab0486b859f3b44c/media/temporal/LOCAL%20INFERENCE%20UPGRADING.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/3c32f05bcbfdb686bb88a1c06c11b8c763717a15/media/PROF%20DSC%20JESSE%20JESSEN.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/d5269ffa2264fcfd8a7c39451f3ffdaa57bfaf41/media/communications/WORLD%20WAR%20III.png',        
   
       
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
