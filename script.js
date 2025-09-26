// Menggunakan Typed.js (Perlu di-install atau di-import via CDN jika ingin lebih mudah)
// Karena kita tidak menggunakan library, kita buat animasi sederhana.

// Array berisi teks yang akan ditampilkan bergantian
const textArray = ["Developer Web", "Desainer Grafis", "Freelancer"];
let textIndex = 0;
let charIndex = 0;
const typingSpeed = 100; // Kecepatan mengetik (milidetik)
const erasingSpeed = 50;  // Kecepatan menghapus
const delayBeforeTyping = 1000; // Jeda sebelum mengetik lagi

const typingElement = document.querySelector('.multiple-text');

function type() {
    // Jika belum selesai mengetik satu teks
    if (charIndex < textArray[textIndex].length) {
        typingElement.textContent += textArray[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        // Jika selesai, tunggu sebentar lalu hapus
        setTimeout(erase, delayBeforeTyping);
    }
}

function erase() {
    // Jika masih ada karakter yang harus dihapus
    if (charIndex > 0) {
        typingElement.textContent = textArray[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
    } else {
        // Jika sudah terhapus semua, pindah ke teks berikutnya
        textIndex = (textIndex + 1) % textArray.length;
        setTimeout(type, 500); // Jeda sebentar sebelum mengetik teks baru
    }
}

// Mulai animasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    if (typingElement) {
        setTimeout(type, 500);
    }
});

// --- PENTING: Penanganan Navigasi ---
// Ini adalah kode sederhana untuk menandai link aktif saat halaman di-scroll (Opsional, tapi bagus untuk dinamisasi)
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};