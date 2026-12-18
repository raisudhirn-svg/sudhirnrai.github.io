
document.addEventListener("DOMContentLoaded", () => {

    // Mobile navigation
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {

        const closeMenu = () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            menuToggle.textContent = "☰";
        };

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (
                !menuToggle.contains(event.target) &&
                !navMenu.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }

    // Automatic copyright year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Smooth scrolling for existing page sections
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const id = link.getAttribute("href");

            if (id === "#") return;

            const target = document.querySelector(id);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

// =========================================
// FUNTIEMUSIC - YOUTUBE PLAYLIST
// =========================================

const favouriteVideos = [
    {
        title: "Hotel California",
        description: "A song I love listening to.",
        url: "https://www.youtube.com/watch?v=1tH7HnGxcNc"
    },
    {
        title: " Despacito ft. Daddy Yankee",
        description: "One of my all-time favourites.",
        url: "https://www.youtube.com/watch?v=kJQP7kiw5Fk"
    },
    {
        title: "Khaled - Didi",
        description: "A song worth listening to again.",
        url: "https://www.youtube.com/watch?v=tTcnIYYeZI8"
    }
];

const musicGrid = document.getElementById("musicGrid");
const musicPlayer = document.getElementById("musicPlayer");

function getYoutubeId(url) {
    try {
        const parsedUrl = new URL(url);
        const host = parsedUrl.hostname.replace(/^www\./, "");

        if (host === "youtu.be") {
            return parsedUrl.pathname.split("/")[1];
        }

        if (
            host === "youtube.com" ||
            host === "m.youtube.com" ||
            host === "music.youtube.com"
        ) {
            if (parsedUrl.pathname === "/watch") {
                return parsedUrl.searchParams.get("v");
            }

            const match = parsedUrl.pathname.match(
                /^\/(?:embed|shorts)\/([^/?]+)/
            );

            return match ? match[1] : null;
        }
    } catch (error) {
        return null;
    }

    return null;
}

function playMusic(videoId, selectedCard) {
    if (!videoId) return;

    musicPlayer.innerHTML = `
        <iframe
            src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0"
            title="Favourite YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
        </iframe>
    `;

    document.querySelectorAll(".music-card").forEach(card => {
        card.classList.remove("active");
    });

    selectedCard.classList.add("active");

    musicPlayer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

if (musicGrid && musicPlayer) {

    favouriteVideos.forEach(video => {

        const videoId = getYoutubeId(video.url);

        if (!videoId) return;

        const card = document.createElement("article");
        card.className = "music-card";

        card.innerHTML = `
            <div class="music-thumbnail" role="button"
                 tabindex="0" aria-label="Play ${video.title}">
                <img
                    src="https://img.youtube.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg"
                    alt="${video.title}"
                    loading="lazy">
                <span class="music-play-icon">
                    <i class="fa-solid fa-play"></i>
                </span>
            </div>

            <div class="music-card-content">
                <h3>${video.title}</h3>
                <p>${video.description}</p>
            </div>
        `;

        const thumbnail = card.querySelector(".music-thumbnail");

        thumbnail.addEventListener("click", () => {
            playMusic(videoId, card);
        });

        thumbnail.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                playMusic(videoId, card);
            }
        });

        musicGrid.appendChild(card);
    });
}

});
