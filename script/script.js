const usersHuman = [{
        type: "humain",
        name: "John Doe",
        email: "j.smith@gmail.com",
        age: 25,
        avatar : './img/john.png',
        icon : './img/john_icon.png',
        latitude : 43.604429,
        longitude : 1.443812
    },
    {
        type: "humain",
        name: "Jane Smith",
        email: "ja.doe@sfr.fr",
        age: 5,
        avatar : './img/jane.png',
        icon : './img/jane_icon.png',
        latitude : 43.60792, 
        longitude : 1.44133
    },
    {
        type: "humain",
        name: "Le Vénérable",
        email: "levy@gmail.com",
        age: 500,
        avatar : './img/venerable.png',
        icon : './img/venerable_icon.png',
        latitude : 43.60053,
        longitude : 1.44590
    }
];

const usersPet = [{
        type: "animal de compagnie",
        espece: "chien",
        name: "Rox",
        age: 7,
        propriétaire: "John Doe",
        avatar : './img/chien.png',
        icon : './img/chien_icon.png',
        latitude : 43.60377,
        longitude : 1.43583
    },
    {
        type: "animal de compagnie",
        espece: "renard",
        name: "Roukie",
        age: 300,
        propriétaire: "Le Vénérable",
        avatar : './img/renard.jpg',
        icon : './img/renard_icon.png',
        latitude : 43.59602,
        longitude : 1.43692
    }
];

const usersXeno = [{
        type: "Xeno",
        espece: "Krogan",
        name: "Wrex",
        menace: "Rouge",
        age: 45,
        avatar : './img/wrex.png',
        icon : './img/wrex_icon.png',
        latitude : 43.59555,
        longitude : 1.45257
    },
    {
        type: "Xeno",
        espece: "Turien",
        name: "Garrus",
        menace: "Vert",
        age: 35,
        avatar : './img/garrus.png',
        icon : './img/garrus_icon.png',
        latitude : 43.61108,
        longitude : 1.45539
    },
    {
        type: "Xeno",
        espece: "Asari",
        name: "Liara",
        menace: "ULTRA Rouge",
        age: 25,
        avatar : './img/liara.png',
        icon : './img/liara_icon.png',
        latitude : 43.61183,
        longitude :  1.43222
    }
];


const tabData = [];
tabData.push(usersHuman, usersPet, usersXeno);

function cardHuman(object) {
    const article = document.createElement("article");
    let nom =document.createElement("h2");
    nom.innerHTML = object.name;
    const image = document.createElement("img");
    image.getAttribute("src", object.avatar);
    image.setAttribute("alt", `Portrait de : ${object.name}`);
    let description = document.createElement("p");
    description.innerHTML = `${object.age},${object.email}`;
    article.append(nom);
    article.appendChild(image);
    article.appendChild(description);
    article.setAttribute("class", "card");
    return article;
};

function cardPet(object) {
    const article = document.createElement("article");
    let nom =document.createElement("h2");
    nom.innerHTML = object.name;
    const image = document.createElement("img");
    image.getAttribute("src", object.avatar);
    image.setAttribute("alt", `Portrait de : ${object.name}`);
    let description = document.createElement("p");
    description.innerHTML = `${object.espece},${object.propriétaire}`;
    article.append(nom);
    article.appendChild(image);
    article.appendChild(description);
    article.setAttribute("class", "card");
    return article;
};

function cardXeno(object) {
    const article = document.createElement("article");
    let nom =document.createElement("h2");
    nom.innerHTML = object.name;
    const image = document.createElement("img");
    image.getAttribute("src", object.avatar);
    image.setAttribute("alt", `Portrait de : ${object.name}`);
    let description = document.createElement("p");
    description.innerHTML = `${object.espece},${object.menace}`;
    article.append(nom);
    article.appendChild(image);
    article.appendChild(description);
    article.setAttribute("class", "card");
    return article;
};

function profil(tab) {
    const cardList = [];
    for (object of tabData) {
            if (object == usersHuman) {
                cardList.push(cardHuman(object));
            } else if (object == usersPet) {
                cardList.push(cardPet(object));
            } else if (object == usersXeno) {
                cardList.push(cardXeno(object));
            } else {
                console.log("Type de Profil non Existant");
            }
        }
        return cardList;
    }
    

console.log(profil(usersHuman));
console.log(profil(usersPet));
console.log(profil(usersXeno));




function profilAll(bigTab) {
    const profils = document.querySelector(".profil")
    for (group of bigTab) {
        for (element of group) {
            let cardTab= profil(group.value);
            return cardTab;
            profils.appendChild(cardTab)
        }
        
    }
}
profilAll(tabData);








let map = L.map('map').setView([ 43.604429, 1.443812], 14);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);


function markerProfil(object) {
    const ICON = L.icon({
        iconURL: object.icon,
        iconSize: [50, 83],
        iconAnchor: [25, 83],
        latitude: object.latitude,
        longitude: object.longitude,
    })
    map.addElement(object)
}
for (objects of tabData) {
    markerProfil(objects)
}