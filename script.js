const destinations = [
    {
        id: 1,
        name: "Bali",
        country: "Indonesia",
        category: "Beach",
        description: "Tropical beaches, peaceful temples and beautiful sunsets.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 2,
        name: "Swiss Alps",
        country: "Switzerland",
        category: "Mountain",
        description: "Snow-covered peaks, green valleys and breathtaking views.",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 3,
        name: "Kyoto",
        country: "Japan",
        category: "City",
        description: "Traditional streets, peaceful gardens and ancient temples.",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 4,
        name: "Santorini",
        country: "Greece",
        category: "Beach",
        description: "White buildings, blue domes and unforgettable sea views.",
        image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 5,
        name: "Banff",
        country: "Canada",
        category: "Mountain",
        description: "Turquoise lakes, forests and magnificent mountain scenery.",
        image: "https://images.unsplash.com/photo-1503614472-8c93d56cd938?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 6,
        name: "Paris",
        country: "France",
        category: "City",
        description: "Romantic streets, beautiful architecture and artistic culture.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 7,
        name: "Machu Picchu",
        country: "Peru",
        category: "Nature",
        description: "An ancient wonder surrounded by dramatic green mountains.",
        image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 8,
        name: "Amazon Rainforest",
        country: "Brazil",
        category: "Nature",
        description: "A world of incredible wildlife and endless green forests.",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 9,
        name: "Maldives",
        country: "Maldives",
        category: "Beach",
        description: "Crystal-clear water, white sand and peaceful island life.",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=85"
    }
];

const destinationGrid = document.getElementById("destinationGrid");
const wishlistGrid = document.getElementById("wishlistGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const wishlistCount = document.getElementById("wishlistCount");
const navWishlistCount = document.getElementById("navWishlistCount");
const emptyWishlist = document.getElementById("emptyWishlist");
const noResults = document.getElementById("noResults");

let activeCategory = "All";
let wishlist = [];

try {
    const savedWishlist = JSON.parse(localStorage.getItem("somewhereSomedayWishlist") || "[]");

    if (Array.isArray(savedWishlist)) {
        wishlist = savedWishlist.filter(id =>
            destinations.some(destination => destination.id === id)
        );
    }
} catch (error) {
    wishlist = [];
}

function saveWishlist() {
    localStorage.setItem("somewhereSomedayWishlist", JSON.stringify(wishlist));
}

function createDestinationCard(destination) {
    const isSaved = wishlist.includes(destination.id);

    return `
        <article class="destination-card">
            <div class="destination-image-wrap">
                <img
                    class="destination-image"
                    src="${destination.image}"
                    alt="${destination.name}"
                    loading="lazy"
                    onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85'"
                >
                <span class="category-tag">${destination.category}</span>
            </div>

            <div class="destination-info">
                <p class="destination-country">${destination.country}</p>
                <h3>${destination.name}</h3>
                <p class="destination-description">${destination.description}</p>

                <div class="card-bottom">
                    <span>DESTINATION ${String(destination.id).padStart(2, "0")}</span>
                    <button
                        class="wishlist-btn ${isSaved ? "saved" : ""}"
                        data-id="${destination.id}"
                    >
                        ${isSaved ? "♥ Saved to wishlist" : "♡ Add to wishlist"}
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderDestinations() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredDestinations = destinations.filter(destination => {
        const matchesCategory =
            activeCategory === "All" || destination.category === activeCategory;

        const matchesSearch =
            destination.name.toLowerCase().includes(searchTerm) ||
            destination.country.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    destinationGrid.innerHTML = filteredDestinations
        .map(destination => createDestinationCard(destination))
        .join("");

    noResults.style.display = filteredDestinations.length === 0 ? "block" : "none";
}

function renderWishlist() {
    const savedDestinations = destinations.filter(destination =>
        wishlist.includes(destination.id)
    );

    wishlistGrid.innerHTML = savedDestinations
        .map(destination => createDestinationCard(destination))
        .join("");

    wishlistCount.textContent = savedDestinations.length;
    navWishlistCount.textContent = savedDestinations.length;

    emptyWishlist.style.display =
        savedDestinations.length === 0 ? "block" : "none";
}

function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveWishlist();
    renderDestinations();
    renderWishlist();
}

destinationGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".wishlist-btn");

    if (!button) return;

    toggleWishlist(Number(button.dataset.id));
});

wishlistGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".wishlist-btn");

    if (!button) return;

    toggleWishlist(Number(button.dataset.id));
});

searchInput.addEventListener("input", renderDestinations);

filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        filterButtons.forEach(item => item.classList.remove("active"));

        this.classList.add("active");
        activeCategory = this.dataset.category;

        renderDestinations();
    });
});

renderDestinations();
renderWishlist();