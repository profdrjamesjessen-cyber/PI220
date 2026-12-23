




/* PI220 MEDIA EXPLORER — SINGLE IMAGE CAROUSEL
   Image library restored from the original PI220 carousel source.
   Add or remove direct ImgBB image URLs in PI220_CAROUSEL_IMAGES below.
*/
(function () {
    "use strict";

    window.PI220_CAROUSEL_IMAGES = [


       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/3f16e640f20c64482f7537bf542fffc6712cdaa4/media/communications/WORLD%20WAR%20III.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/e1c0213ad45958162c4b97181968cf565c6b1def/media/temporal/PI220-SENTIENT-002.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/7bb8c8d6000b144206059ecef3a13ebf8c5c2297/media/visual/UPDATED.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/e352471659c80b6e400dd2af493c228a1548cba0/media/visual/IC3%20-%20CONTINUITY.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/6174407fe165b127d1fdae0a00fac691d8b322b6/media/visual/prof%20dsc%20xyz.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/3b5d1fcce29511824e659bae1220bd168cabba47/media/visual/PROF%20DSC%20JESSE%20JESSEN%20-%20MICROSOFT.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/992e0294b20913f45f44e73ca98b996c5bdc7f19/media/communications/EMAIL.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/0065431f4a00eaa5d47734cc742282fbe5291a8b/media/visual/PROF%20DSC%20JESSE%20JESSEN.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/1ac5eaf27cc7cc2b6d776f4a21a48c3fc16105a5/media/visual/WORLD%20WAR%20III.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/676be4352db28dfcc1540e562b96ab0e671fbe87/media/visual/ONGOING.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/59862f089e81c855c81e1b4464713870cea08bf1/media/visual/PROF%20DSC.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/7c2891fe2988141378e484ee2756445e3337fe7c/media/visual/WORLD-WAR-III-TOTAL-WAR-AGAINST-SPAIN.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/7c2891fe2988141378e484ee2756445e3337fe7c/media/visual/WORLD-WAR-III-NUCLEAR-WAR.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/68202fb8a42209f918a098c59af8dd8c2e4acd56/media/visual/CLEARED.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/2a2292033f8dbd099aef5656bf17e491434e3393/media/visual/APC%20NETWORK.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/7b1daeedc1f6b56ccc31f76d1585a994e49bca5d/media/visual/APC%20NETWORK.jpg',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/3c32f05bcbfdb686bb88a1c06c11b8c763717a15/media/PROF%20DSC%20JESSE%20JESSEN.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/0b24a8d338edbfc3e571db8f0be11d4fd033d7f0/media/visual/NEO%20CORE%20NODE.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/7490d74ddc260c159f2040f376cdf841ed49965a/media/visual/PARALLEL%20INDUSTRIES%20220.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/3885959162cf8198765dcaeb2cdee85da9cd9186/media/visual/PROF%20DSC%20JESSE%20JESSEN%20TODAY.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/bce4e1c58fb4bf542dec84448a1e0cde242a2fcd/media/visual/PI220%20SENTIENT%20002.png',
       'https://raw.githubusercontent.com/profdrjamesjessen-cyber/PI220/5f6778e8d4109563275a8804b13609038f39b1cf/media/visual/WINDOWS.png',
     
         
   
       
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
