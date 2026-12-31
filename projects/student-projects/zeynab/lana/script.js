let albums = {
    "Born To Die": {
        year: "2012",
        cover: "images/born-to-die.jpg",
        description: "A cinematic pop album filled with nostalgia and dreamy melodies.",
        songs: [
            "Born To Die",
            "Off to the Races",
            "Blue Jeans",
            "Video Games",
            "Diet Mountain Dew",
            "National Anthem",
            "Dark Paradise",
            "Radio",
            "Carmen",
            "Million Dollar Man",
            "Summertime Sadness",
            "This Is What Makes Us Girls"
        ]
    },

    "Ultraviolence": {
        year: "2014",
        cover: "images/ultraviolence.jpg",
        description: "A darker album with dreamy rock and atmospheric sounds.",
        songs: [
            "Cruel World",
            "Ultraviolence",
            "Shades of Cool",
            "Brooklyn Baby",
            "West Coast",
            "Sad Girl",
            "Pretty When You Cry",
            "Money Power Glory",
            "Fucked My Way Up to the Top",
            "Old Money",
            "The Other Woman"
        ]
    },

    "Norman F. Rockwell!": {
        year: "2019",
        cover: "images/nfr.jpg",
        description: "An emotional album with poetic lyrics and soft rock influences.",
        songs: [
            "Norman fucking Rockwell",
            "Mariners Apartment Complex",
            "Venice Bitch",
            "Fuck it I love you",
            "Doin' Time",
            "Love song",
            "Cinnamon Girl",
            "How to disappear",
            "California",
            "The greatest",
            "Bartender",
            "Happiness is a butterfly",
            "hope is a dangerous thing..."
        ]
    },

    "Did You Know...": {
        year: "2023",
        cover: "images/did-you-know.jpg",
        description: "An intimate and reflective album with beautiful storytelling.",
        songs: [
            "The Grants",
            "Did you know that there's a tunnel under Ocean Blvd",
            "Sweet",
            "A&W",
            "Judah Smith Interlude",
            "Candy Necklace",
            "Jon Batiste Interlude",
            "Kintsugi",
            "Fingertips",
            "Paris, Texas",
            "Grandfather please stand...",
            "Let The Light In",
            "Margaret",
            "Fishtail",
            "Peppers",
            "Taco Truck x VB"
        ]
    }
};

function showAlbum(name) {
    let album = albums[name];

    document.getElementById("album-cover").src = album.cover;
    document.getElementById("album-title").innerText = name;
    document.getElementById("album-year").innerText = album.year;
    document.getElementById("album-description").innerText = album.description;

    let list = document.getElementById("album-tracks");
    list.innerHTML = "";

    album.songs.forEach(function(song) {
        list.innerHTML += "<li>" + song + "</li>";
    });

    document.getElementById("album-info").classList.add("active");
}

function closeAlbum() {
    document.getElementById("album-info").classList.remove("active");
}

let quotes = [
    "Music is the closest thing to magic.",
    "Every song tells a different story.",
    "Some memories never fade.",
    "Art is a beautiful way to express yourself."
];

let number = 0;

function newQuote() {
    number++;

    if (number >= quotes.length) {
        number = 0;
    }

    document.getElementById("quote-text").innerText =
        quotes[number];
}
