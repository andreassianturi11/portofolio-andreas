// ====================================
// Inisialisasi Particles.js (Hitam Pekat, Partikel Cerah, Kecepatan 5)
// ====================================

particlesJS('particles-js', {
    "particles": {
        "number": {
            "value": 35, // Jumlah partikel sedikit
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#ffffff" // Warna titik putih cerah
        },
        "shape": {
            "type": "circle",
        },
        "opacity": {
            "value": 0.6, 
            "random": false, 
            "anim": { "enable": false }
        },
        "size": {
            "value": 3, // Ukuran titik kecil
            "random": false, 
            "anim": { "enable": false }
        },
        "line_linked": {
            "enable": true,
            "distance": 150, // Jarak garis lebih jauh
            "color": "#cccccc", // Warna garis abu-abu terang
            "opacity": 0.4, 
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 5, // KECEPATAN: 5 (Cepat)
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "bounce",
            "bounce": true,
            "attract": {
                "enable" : false,
            }
        }
    },
    // Interaktivitas
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab" 
            },
            "onclick": {
                "enable": true,
                "mode": "push" 
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 1
                }
            },
            "push": {
                "particles_number": 4
            }
        }
    },
    "retina_detect": true
});