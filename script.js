
const folderName = "smartphones";
let products;

let productsContainer = document.querySelector("#productsContainer");
let favoritesCount = document.getElementById("favorites-count");
let favorites = [];
let productsContainerFavori = document.getElementById("productsContainerFavori");

// Récupérer les favoris
function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites") || "[]")
        ;
}

// Enregistrer les favoris
function saveFavorites(favorites) {
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

// Mettre à jour le compteur
function updateFavoritesCount() {
    if (favoritesCount) {
        favoritesCount.textContent = "Nombre de favori : " + getFavorites().length;
    }
}
updateFavoritesCount();
// Récupérer les favoris au chargement
favorites = getFavorites();



// Récupérer les produits
fetch(`data/${folderName}/products.json`)
    .then(res => res.json())
    .then(data => {

        console.log(data);

        products = data.products;

        console.log(products);
        console.log(favorites);
        // Afficher les produits
        products.forEach(produit => {
            createProductCard(produit);
        });

        // Activer les boutons favoris
        boutonFavori();

    })
    .catch(error => {
        console.error("Erreur lors du chargement des produits :", error);
    });


// Créer une carte produit
function createProductCard(produit) {

    let classeFavori = "";

    // Vérifie si le produit est déjà dans les favoris
    if (getFavorites().includes(Number(produit.id))) {
        classeFavori = "is-favorite";
    }

    let carte = `
        <article class="product-card ${classeFavori}" data-id="${produit.id}">
            <div class="product-image">
                <a href="product.html?id=${produit.id}">
                    <img src="${produit.images[0]}" alt="Image de ${produit.title}">
                </a>
            </div>
            <div class="product-info">

                <p class="product-brand">${produit.brand}</p>

                <h3>${produit.title}</h3>

                <p class="product-description">
                    ${produit.description}
                </p>
             <div class="product-meta flex align-center space-between">

                    <span class="product-rating">
                        <i class="fa-solid fa-star" aria-hidden="true"></i>
                        ${produit.rating}
                    </span>

                    <span class="product-stock">
                        ${produit.stock} en stock
                    </span>

                </div>

                <p class="product-price">
                    ${produit.price} €
                    <button class="button button-primary" data-id="${produit.id}"type="button">Ajouter au panier</button>
                </p>

            </div>

            <div class="favorite-button-wrapper">

                <button class="favorite-button ${classeFavori}"
                    type="button"
                    aria-label="Ajouter ${produit.title} aux favoris">

                    <i class="fa-regular fa-heart" aria-hidden="true"></i>

                    <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>

                </button>

            </div>
            

        </article>
    `;

    productsContainer.innerHTML += carte;
}


// boutons favoris
function boutonFavori() {

    let boutons = document.querySelectorAll(".favorite-button");

    boutons.forEach(bouton => {

        bouton.addEventListener("click", function () {

            let productCard = bouton.closest(".product-card");

            const productId = Number(productCard.getAttribute("data-id"));

            let favorites = getFavorites();

            if (favorites.includes(productId)) {

                // Retirer le produit des favoris
                favorites = favorites.filter(id => id !== productId);

                bouton.classList.remove("is-favorite");
                productCard.classList.remove("is-favorite");

            } else {

                // Ajouter le produit aux favoris
                favorites.push(productId);

                bouton.classList.add("is-favorite");
                productCard.classList.add("is-favorite");

            }

            // Enregistre les favoris
            saveFavorites(favorites);

            //met à jour le compteur
            updateFavoritesCount();

        });

    });

}


// tri
document.getElementById("sort-products").addEventListener("change", (event) => {

    let tri = event.target.value;

    let produitCopie = products.slice();

    if (tri == "price-ascending") {
        produitCopie.sort((a, b) => a.price - b.price);
    }

    else if (tri == "price-descending") {
        produitCopie.sort((a, b) => b.price - a.price);
    }

    else if (tri == "rating-ascending") {
        produitCopie.sort((a, b) => a.rating - b.rating);
    }

    else if (tri == "rating-descending") {
        produitCopie.sort((a, b) => b.rating - a.rating);
    }

    else if (tri == "alphabetical") {
        produitCopie.sort((a, b) => a.title.localeCompare(b.title));
    }

    productsContainer.innerHTML = "";

    produitCopie.forEach(produit => {
        createProductCard(produit);
    });

    boutonFavori();

});


// filtrage par marque
document.querySelector(".brand-options").addEventListener("change", (event) => {

    const texte = event.target.value.toLowerCase();

    productsContainer.innerHTML = "";

    let produitsFiltres = products.filter(p =>
        p.brand.toLowerCase().includes(texte)
    );

    produitsFiltres.forEach(produit => {
        createProductCard(produit);
    });

    boutonFavori();

});


// filtrage par prix maximum
document.querySelector("#max-price").addEventListener("change", (event) => {

    const prixMaximum = Number(event.target.value);

    productsContainer.innerHTML = "";

    let produitsFiltres = products.filter(p =>
        p.price <= prixMaximum
    );

    produitsFiltres.forEach(produit => {
        createProductCard(produit);
    });

    boutonFavori();

});


let labelPrixMaximum = document.querySelector(".control-hint");

let inputPrixMaximum = document.getElementById("max-price");

inputPrixMaximum.addEventListener("input", (event) => {

    labelPrixMaximum.textContent = event.target.value + " €";

});


// recherche par nom
let input = document.getElementById("search-products");

document.querySelector(".button-primary").addEventListener("click", (event) => {

    const texte = input.value.toLowerCase();

    productsContainer.innerHTML = "";

    const produitsRecherche = products.filter(p =>
        p.title.toLowerCase().includes(texte)
    );

    produitsRecherche.forEach(produit => {
        createProductCard(produit);
    });

    boutonFavori();

});
