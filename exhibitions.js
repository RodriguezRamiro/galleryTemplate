/* //galleryTemplate/exhibitions.js */

/* =====================================================
   EXHIBITION DATA

   Loads published exhibitions from Supabase.
===================================================== */

async function loadPublishedExhibitions() {

    const { data, error } = await window.supabaseClient
        .from("exhibitions")
        .select("id, title, description, status, sort_order")
        .eq("status", "published")
        .order("sort_order", { ascending: false });

    if (error) {

        console.error(
                "Unable to load published exhibitions:",
                error
        );

        return [];
    }

    console.log(
        "Published exhibitions loaded:",
        data
    )

    return data;
}

/* =====================================================
   EXHIBITION ARTWORK

   Loads published artwork assigned to exhibitions.
===================================================== */

async function loadPublishedExhibitionArtworks(){

    const { data, error } = await window.supabaseClient
        .from("artworks")
        .select(`
            id,
            title,
            image_url,
            exhibition_id,
            sort_order
            `)
            .eq("published", true)
            .not("exhibition_id", "is", null)
            .order("sort_order", {ascending: true });

    if (error) {

        console.error(
            "Unable to load exhibition artwork:",
            error
        );

        return [];
    }

    console.log(
        "Published exhibition artwork loaded:",
        data
    );

    return data;
}


/* =====================================================
   ARCHIVE INITIALIZATION

   Loads the data required by the exhibition archive.
===================================================== */

async function initializeExhibitionArchive() {

    const [
        exhibitions,
        artworks
    ] = await Promise.all([
        loadPublishedExhibitions(),

        loadPublishedExhibitionArtworks()

    ]);

    console.log(
            "Exhibition archive data ready:",
            {
                exhibitions,
                artworks
            }
    );

    // Identify the newest published exhibiton.
    const featuredExhibition = exhibitions[0];

    // Find its leading published artwork.

    const featuredArtwork = artworks.find(

        artwork =>
            artwork.exhibition_id === featuredExhibition?.id
    )

    // Render the featured exhibition.
    renderFeaturedExhibition(
        featuredExhibition,
        featuredArtwork
    );

    // Render previous published exhibitions.

    renderExhibitionArchive(
        exhibitions,
        artworks
    );

}



/* =====================================================
   FEATURED EXHIBITION

   Renders the leading published exhibition.
===================================================== */

function renderFeaturedExhibition(exhibition, artwork) {

    const featuredContainer =
        document.querySelector("#featured-exhibition");

    if (!featuredContainer) {

        console.error(
            "Featured exhibition container not found."
        );

        return;
    }

    if (!exhibition || !artwork) {

        console.warn(
            "Featured exhibition or representative artwork is missing."
        );

        return
    }

    const featured = document.createElement("article");

    featured.className = "archive-featured";

    const artworkContainer = document.createElement("div");

    artworkContainer.className = "archive-featured-artwork";

    const image = document.createElement("img");

    image.src = artwork.image_url;

    image.alt = `${artwork.title} - artwork from ${exhibition.title}`;

    image.loading = "eager";

    artworkContainer.appendChild(image);

    const details = document.createElement("div");

    details.className = "archive-featured-details";

    const eyebrow = document.createElement("p");

    eyebrow.className = "eyebrow";

    eyebrow.textContent = "Featured Exhibition";

    const title = document.createElement("h2");

    title.textContent = exhibition.title;


    const description = document.createElement("p");

    description.textContent = exhibition.description || "";


    const link = document.createElement("a");

    link.href =
    `/?exhibition=${encodeURIComponent(exhibition.id)}`;

    link.className = "archive-exhibition-link";

    link.textContent = "Enter Exhibition →";

    details.append(
        eyebrow,
        title,
        description,
        link
    );


    featured.append(
        artworkContainer,
        details
    );

    featuredContainer.replaceChildren(featured);

}


/* =====================================================
   PREVIOUS EXHIBITIONS ARCHIVE

   Renders earlier published exhibitions.
===================================================== */

function renderExhibitionArchive(exhibition, artworks){

    const archiveSection =
        document.querySelector(".archive-collection");

    const archiveGrid =
        document.querySelector("#archive-grid");

    if (!archiveSection || !archiveGrid){

        console.error(
                "Exhibition archive containers not found."
        );

        return;
    }

    // Exclude the newest exhibitoin.
    // It is already displayed in the feautured section.

    const previousExhibitions = exhibition.slice(1);

    // Clear any exhisting archive cards.

    archiveGrid.replaceChildren();

    // Hide the archive section when no previous exhibition exist.

    if (previousExhibitions.length === 0){

        archiveSection.hidden = true

        return;
    }

    archiveSection.hidden = false;

    previousExhibitions.forEach(exhibition => {

        // Find the leading artwork for this exhibtion.

        const artwork = artworks.find(
            item =>
                item.exhibition_id === exhibition.id
        );

        // Skip exhibtions without representative artwork.

        if (!artwork) {

            console.warn(
                    "No representative artwork found for:",
                    exhibition.title
            );

            return
        }

        const card = document.createElement("article");

        card.className = "archive-card";

        // Artwork image.

        const artworkContainer =
            document.createElement("div")

        artworkContainer.className = "archive-card-artwork";

        const image = document.createElement("img");

        image.src = artwork.image_url;

        image.alt =
            `${artwork.title} - artwork from ${exhibition.title}`;

        image.loading = "lazy";

        artworkContainer.appendChild(image);

        // Exhibition details.

        const details = document.createElement("div");

        details.className = "archive-card-details";

        const title = document.createElement("h3");

        title.textContent = exhibition.title;

        const description  = document.createElement("p");

        description.textContent =
            exhibition.description || "";

        // Exhibition Link.

        const link = document.createElement("a");

        link.href =
        `/?exhibition=${encodeURIComponent(exhibition.id)}`;

        link.className = "archive-exhibition-link";

        link.textContent = "Explore Exhibition →";

        details.append(
            title,
            description,
            link
        );

        card.append(
            artworkContainer,
            details
        );

        archiveGrid.appendChild(card);
    });

    // Hide the seciton if no exhibitions could be rendered.

    if ( archiveGrid.children.length === 0) {

        archiveSection.hidden = true;
    };

}


/* =====================================================
   ARCHIVE THEME SYSTEM

   Preserves the visitor's theme preference across pages.
===================================================== */


function initializeArchiveTheme() {

    const themeToggle = document.querySelector(".theme-toggle");

    const savedTheme = localStorage.getItem("atelier-theme");

    const theme = savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : "light";

    applyArchiveTheme(theme);

    themeToggle?.addEventListener("click", toggleArchiveTheme);
}

function toggleArchiveTheme() {

    const currentTheme = document.documentElement.dataset.theme;

    const nextTheme = currentTheme === "dark"
        ? "light"
        : "dark";

    applyArchiveTheme(nextTheme);

    localStorage.setItem("atelier-theme", nextTheme);

}


function applyArchiveTheme(theme){

    document.documentElement.dataset.theme = theme;

    const themeToggle = document.querySelector(".theme-toggle");

    if (!themeToggle) {
        return;
    }

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "switch to ligth mode"
            : "Switch to dark mode"
    );
}


/* =====================================================
   ARCHIVE NAVIGATION

   Controls the mobile navigation drawer.
===================================================== */

function initializeArchiveNAvigation(){

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (!menuToggle || !navigation) {
        return;
    }

    menuToggle.addEventListener("click", () => {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

            toggleArchiveNavigation(!isExpanded);
    });

    navigation.addEventListener("click", event => {

        if (event.target.closest("a")) {
            closeArchiveNavigation();

        }
    });

    document.addEventListener("keydown", event => {

        if ( event.key === "Escape") {
            closeArchiveNavigation();
        }
    });
}

function toggleArchiveNavigation(open) {

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (!menuToggle || !navigation) {
        return;
    }

    navigation.classList.toggle("open", open);

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
    );
}

function closeArchiveNavigation() {

    toggleArchiveNavigation(false);
}


/* =====================================================
   START EXHIBITION ARCHIVE
===================================================== */

initializeArchiveTheme();
initializeArchiveNAvigation();
initializeExhibitionArchive();