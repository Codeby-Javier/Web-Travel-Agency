// Data destinasi
const destinations = [
    {
        id: 1,
        name: "Bali, Indonesia",
        image: "https://placehold.co/400x300/4F46E5/FFFFFF?text=Bali",
        price: 1299,
        rating: 4.8,
        reviews: 2341,
        duration: "7 hari",
        description: "Nikmati perpaduan budaya, pantai, dan petualangan.",
        highlights: ["Pantai", "Pura", "Sawah", "Spa"]
    },
    {
        id: 2,
        name: "Paris, Prancis",
        image: "https://placehold.co/400x300/EC4899/FFFFFF?text=Paris",
        price: 1899,
        rating: 4.9,
        reviews: 1876,
        duration: "6 hari",
        description: "Jatuh cinta dengan Kota Cahaya.",
        highlights: ["Eiffel", "Louvre", "Seine", "Kafe"]
    },
    {
        id: 3,
        name: "Tokyo, Jepang",
        image: "https://placehold.co/400x300/059669/FFFFFF?text=Tokyo",
        price: 2199,
        rating: 4.7,
        reviews: 1543,
        duration: "8 hari",
        description: "Harmoni tradisi dan modernitas.",
        highlights: ["Shibuya", "Kuil", "Pasar", "Fuji"]
    },
    {
        id: 4,
        name: "Santorini, Yunani",
        image: "https://placehold.co/400x300/DC2626/FFFFFF?text=Santorini",
        price: 1699,
        rating: 4.9,
        reviews: 2109,
        duration: "5 hari",
        description: "Matahari terbenam menakjubkan.",
        highlights: ["Oia", "Gunung Api", "Anggur", "Pantai"]
    },
    {
        id: 5,
        name: "New York, AS",
        image: "https://placehold.co/400x300/7C3AED/FFFFFF?text=New+York",
        price: 1499,
        rating: 4.6,
        reviews: 3241,
        duration: "6 hari",
        description: "Rasakan energi Big Apple.",
        highlights: ["Times Sq", "Central Park", "Broadway"]
    },
    {
        id: 6,
        name: "Dubai, UEA",
        image: "https://placehold.co/400x300/EA580C/FFFFFF?text=Dubai",
        price: 2399,
        rating: 4.8,
        reviews: 1876,
        duration: "7 hari",
        description: "Kemewahan dan keajaiban arsitektur.",
        highlights: ["Burj Khalifa", "Safari", "Belanja"]
    }
];

let favorites = new Set();

function renderDestinations() {
    const container = document.getElementById('destinations-container');
    container.innerHTML = '';
    
    destinations.forEach(dest => {
        const isFav = favorites.has(dest.id);
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.innerHTML = `
            <div class="card-image">
                <img src="${dest.image}" alt="${dest.name}" loading="lazy">
                <button class="favorite-btn ${isFav ? 'active' : ''}" data-id="${dest.id}">
                    <i class="fas fa-heart"></i>
                </button>
                <div class="duration-badge">${dest.duration}</div>
            </div>
            <div class="card-content">
                <div class="card-header">
                    <h3 style="font-size: 1.25rem; font-weight: 700;">${dest.name}</h3>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${dest.rating}</span>
                    </div>
                </div>
                <p style="color: #64748b; font-size: 14px; margin: 8px 0;">${dest.description}</p>
                <div class="highlights">
                    ${dest.highlights.map(h => `<span class="highlight">${h}</span>`).join('')}
                </div>
                <div class="card-footer">
                    <div>
                        <div class="price">Rp${dest.price.toLocaleString()}</div>
                        <div class="reviews">${dest.reviews.toLocaleString()} ulasan</div>
                    </div>
                    <a href="https://www.youtube.com/@JaviActivity" target="_blank" class="view-btn">Lihat Detail</a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // Event listener favorit
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            if (favorites.has(id)) {
                favorites.delete(id);
                this.classList.remove('active');
            } else {
                favorites.add(id);
                this.classList.add('active');
            }
        });
    });
}

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => {
    renderDestinations();
    
    // Set tanggal default
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);
    
    document.getElementById('checkInDate').valueAsDate = today;
    document.getElementById('checkOutDate').valueAsDate = nextWeek;
    
    // Tombol navigasi
    document.getElementById('bookBtn').addEventListener('click', () => {
        document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
    });
    
    document.getElementById('ctaBookBtn').addEventListener('click', () => {
        document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
    });
    
    document.getElementById('ctaContactBtn').addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Pencarian
    document.getElementById('searchBtn').addEventListener('click', () => {
        const dest = document.getElementById('destinationSelect').value;
        if (!dest) {
            alert('Silakan pilih destinasi!');
            return;
        }
        document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
        alert('Pencarian berhasil! Silakan pilih paket perjalanan di bawah.');
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    mobileMenuBtn.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    });

    // Close mobile menu when clicking on links
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                nav.style.display = 'none';
            }
        });
    });
});

// Handle window resize
window.addEventListener('resize', () => {
    const nav = document.querySelector('nav');
    if (window.innerWidth >= 768) {
        nav.style.display = 'block';
    } else {
        nav.style.display = 'none';
    }
});