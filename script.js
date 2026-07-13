/* ===================================== */
/* PROJECT MI CONEJITO */
/* ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ========================= */
    /* LOADER */
    /* ========================= */

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1000);

    }, 2000);



    /* ========================= */
    /* HERO BUTTON */
    /* ========================= */

    const beginButton = document.getElementById("beginButton");

    beginButton.addEventListener("click", () => {

        document.getElementById("journey").scrollIntoView({

            behavior: "smooth"

        });

    });



    /* ========================= */
    /* CURSOR GLOW */
    /* ========================= */

    const glow = document.getElementById("cursorGlow");

    document.addEventListener("mousemove", (e) => {

        glow.style.left = e.clientX + "px";

        glow.style.top = e.clientY + "px";

    });



    /* ========================= */
    /* MUSIC */
    /* ========================= */

    const music = document.getElementById("backgroundMusic");

    const musicButton = document.getElementById("musicButton");

    let playing = false;

    musicButton.addEventListener("click", () => {

        if (!playing) {

            music.play();

            playing = true;

            musicButton.innerHTML = "⏸";

        } else {

            music.pause();

            playing = false;

            musicButton.innerHTML = "🎵";

        }

    });

});
    /* ========================= */
    /* LOVE COUNTER */
    /* ========================= */

    const anniversary = new Date("May 13, 2026 00:00:00").getTime();

    function updateCounter(){

        const now = new Date().getTime();

        const distance = now - anniversary;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));

        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").textContent = days;

        document.getElementById("hours").textContent = hours;

        document.getElementById("minutes").textContent = minutes;

        document.getElementById("seconds").textContent = seconds;

    }

    updateCounter();

    setInterval(updateCounter,1000);



    /* ========================= */
    /* PHOTO VIEWER */
    /* ========================= */

    const photos = document.querySelectorAll(".photo-card img");

    const viewer = document.getElementById("imageViewer");

    const viewerImage = document.getElementById("viewerImage");

    const closeViewer = document.getElementById("closeViewer");

    photos.forEach(photo=>{

        photo.addEventListener("click",()=>{

            viewer.classList.add("active");

            viewerImage.src = photo.src;

        });

    });

    closeViewer.addEventListener("click",()=>{

        viewer.classList.remove("active");

    });

    viewer.addEventListener("click",(e)=>{

        if(e.target===viewer){

            viewer.classList.remove("active");

        }

    });



    /* ========================= */
    /* GIFT */
    /* ========================= */

    const gift = document.getElementById("giftBox");

    const letter = document.getElementById("letterSection");

    if(gift){

        gift.addEventListener("click",()=>{

            letter.scrollIntoView({

                behavior:"smooth"

            });

        });

    }
    /* ========================= */
    /* SHOOTING STARS */
    /* ========================= */

    const shootingContainer = document.getElementById("shootingStars");

    function createShootingStar(){

        const star = document.createElement("div");

        star.classList.add("shooting-star");

        star.style.left = Math.random()*window.innerWidth + "px";

        star.style.top = Math.random()*300 + "px";

        star.style.animationDuration = (Math.random()*2+3) + "s";

        shootingContainer.appendChild(star);

        setTimeout(()=>{

            star.remove();

        },5000);

    }

    setInterval(createShootingStar,1800);



    /* ========================= */
    /* SCROLL ANIMATIONS */
    /* ========================= */

    const sections = document.querySelectorAll(
        "#journey, #giftSection, #letterSection, #gallery, #videos, #loveCounter, #finalMessage"
    );

    sections.forEach(section=>{

        section.classList.add("fade-up");

    });

    const observer = new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:.2

    });

    sections.forEach(section=>{

        observer.observe(section);

    });



    /* ========================= */
    /* EASTER EGG */
    /* ========================= */

    let clicks = 0;

    const heroTitle = document.querySelector("#hero h1");

    heroTitle.addEventListener("click",()=>{

        clicks++;

        if(clicks===7){

            alert("🐇 You found a secret... I love you more than words can ever explain. ❤️");

            clicks=0;

        }

    });



    /* ========================= */
    /* RANDOM LITTLE MESSAGES */
    /* ========================= */

    const messages=[

        "❤️ I love you.",

        "🐇 You're my favorite little bunny.",

        "🌌 Distance never stood a chance.",

        "✨ Thank you for choosing me.",

        "🤍 You're my safest place."

    ];

    setInterval(()=>{

        console.log(messages[Math.floor(Math.random()*messages.length)]);

    },12000);
