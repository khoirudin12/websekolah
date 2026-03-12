// 1. Toggle Menu Mobile (Hamburger)
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Tutup menu ketika link diklik (untuk mobile)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 2. Highlight Active Menu saat Scroll (Navbar Scroll Spy)
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Mengurangi 100px untuk trigger yang lebih responsif
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// 3. Load Data Galeri (Contoh Data Dinamis)
const galleryGrid = document.querySelector('.gallery-grid');
const galleryItems = [
    { img: 'https://placehold.co/600x400/2563eb/white?text=Kelas+Interaktif', caption: 'Kegiatan Belajar Mengajar' },
    { img: 'https://placehold.co/600x400/f59e0b/white?text=Perpustakaan', caption: 'Suasana Perpustakaan' },
    { img: 'https://placehold.co/600x400/10b981/white?text=Olahraga', caption: 'Lapangan Olahraga' },
    { img: 'https://placehold.co/600x400/ef4444/white?text=Praktikum', caption: 'Praktikum IPA' },
    { img: 'https://placehold.co/600x400/8b5cf6/white?text=Seni', caption: 'Ekstrakurikuler Seni' },
    { img: 'https://placehold.co/600x400/ec4899/white?text=Upacara', caption: 'Upacara Bendera' },
];

function loadGallery() {
    galleryGrid.innerHTML = galleryItems.map(item => `
        <div class="gallery-item">
            <img src="${item.img}" alt="${item.caption}" loading="lazy">
            <p>${item.caption}</p>
        </div>
    `).join('');
}

// 4. Load Data Guru & Tendik (Contoh Data Dinamis)
const staffGrid = document.getElementById('staff-grid');
const staffData = [
    { name: 'Dr. Ahmad Fauzi, M.Pd.', role: 'Kepala Sekolah', img: 'https://placehold.co/400x400/2563eb/white?text=Dr.+Ahmad' },
    { name: 'Siti Aminah, S.Pd.', role: 'Wakil Kepala Sekolah', img: 'https://placehold.co/400x400/10b981/white?text=Siti+A' },
    { name: 'Budi Santoso, S.Si.', role: 'Guru Matematika', img: 'https://placehold.co/400x400/f59e0b/white?text=Budi+S' },
    { name: 'Dewi Lestari, M.Hum.', role: 'Guru Bahasa Inggris', img: 'https://placehold.co/400x400/ef4444/white?text=Dewi+L' },
    { name: 'Rudi Hermawan, S.Kom.', role: 'Staff IT & Tendik', img: 'https://placehold.co/400x400/8b5cf6/white?text=Rudi+H' },
    { name: 'Nina Wulandari, A.Md.', role: 'Administrasi', img: 'https://placehold.co/400x400/ec4899/white?text=Nina+W' },
];

function loadStaff() {
    staffGrid.innerHTML = staffData.map(person => `
        <div class="staff-card">
            <img src="${person.img}" alt="${person.name}" loading="lazy">
            <h3>${person.name}</h3>
            <p>${person.role}</p>
        </div>
    `).join('');
}

// 5. Form Kontak (Simulasi Pengiriman)
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Mencegah reload halaman

    // Ambil data form
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Validasi sederhana
    if (name && email && message) {
        // Simulasi sukses
        alert(`Terima kasih ${name}! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda melalui email (${email}).`);
        contactForm.reset(); // Kosongkan form
    } else {
        alert('Mohon isi semua bidang formulir.');
    }
});

// 6. Panggil semua fungsi load data saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    loadGallery();
    loadStaff();
});