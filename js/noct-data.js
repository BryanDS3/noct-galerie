/* NOCT — données partagées : artistes exposés + index des pages, utilisés par la recherche et par la page Exposition */

const NOCT_ARTISTS = [
    {
        name: "TIRED",
        genre: "Illustration traditionnelle",
        avatar: "img/Artist_TIRED.png",
        artworks: [
            { src: 'img/E_2026_1_TIREDLD_1.jpg', title: "Œuvre I", desc: "Description de l'œuvre I par TIRED." },
            { src: 'img/E_2026_1_TIREDLD_2.jpg', title: "Œuvre II", desc: "Description de l'œuvre II par TIRED." },
            { src: 'img/E_2026_1_TIREDLD_3.jpg', title: "Œuvre III", desc: "Description de l'œuvre III par TIRED." }
        ]
    },
    {
        name: "LUDO",
        genre: "Animation 2D",
        avatar: "img/Artist_LUDO.png",
        artworks: [
            { src: 'img/E_2026_1_LUDO_1.jpg', title: "Œuvre I", desc: "Description de l'œuvre I par LUDO." },
            { src: 'img/E_2026_1_LUDO_2.jpg', title: "Œuvre II", desc: "Description de l'œuvre II par LUDO." },
            { src: 'img/E_2026_1_LUDO_3.jpg', title: "Œuvre III", desc: "Description de l'œuvre III par LUDO." },
            { src: 'img/E_2026_1_LUDO_4.jpg', title: "Œuvre IV", desc: "Description de l'œuvre IV par LUDO." },
            { src: 'img/E_2026_1_LUDO_5.jpg', title: "Œuvre V", desc: "Description de l'œuvre V par LUDO." }
        ]
    },
    {
        name: "SIEKOULA",
        genre: "Illustration digitale",
        avatar: "img/Artist_SIEKOULA.png",
        artworks: [
            { src: 'img/E_2026_1_SIEKOULA_1.png', title: "Œuvre I", desc: "Description de l'œuvre I par SIEKOULA." },
            { src: 'img/E_2026_1_SIEKOULA_2.png', title: "Œuvre II", desc: "Description de l'œuvre II par SIEKOULA." },
            { src: 'img/E_2026_1_SIEKOULA_3.png', title: "Œuvre III", desc: "Description de l'œuvre III par SIEKOULA." },
            { src: 'img/E_2026_1_SIEKOULA_4.png', title: "Œuvre IV", desc: "Description de l'œuvre IV par SIEKOULA." }
        ]
    }
];

const NOCT_PAGES_INDEX = [
    { title: "À propos de NOCT", url: "about.html", meta: "Page du site", keywords: "à propos objectifs histoire exposer participer portfolio candidature concept galerie virtuelle" },
    { title: "Règlement Intérieur", url: "rules.html", meta: "Page du site", keywords: "règlement règles conditions charte" }
];
