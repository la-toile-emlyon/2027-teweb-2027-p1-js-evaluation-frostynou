
const folderName = "smartphones";
let products;

let productsContainer = document.querySelector("#productsContainer");

fetch(`data/${folderName}/products.json`)
.then(res => res.json())
.then(data => {
    console.log(data);
    products = data.products;
    console.log(products)
    products.forEach(produit => {
      
        createProductCard(produit);
    });
    boutonFavori();
  
});
let favoritesCount = document.getElementById("favorites-count");
let favorites = [];

//fonction pour récupérer les favoris 
function getFavorites() {
    return JSON.parse(localStorage.getItem('favorites')) || [];
}

// fonction pour lire les favoris
function saveFavorites(favorites) {
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

favorites = getFavorites();
favoritesCount.textContent = favorites.length;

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

                productCard.classList.toggle("is-favorite");

            } else {

                // Ajouter le produit aux favoris
                favorites.push(productId);
                productCard.classList.toggle("is-favorite");
            }

            saveFavorites(favorites);

            favoritesCount.textContent = favorites.length;

        });

    });

}

    


function createProductCard(produit) {
     let classeFavori = "";
   if (getFavorites().includes(Number(produit.id))) {
    classeFavori = 'is-favorite';
}

  // data-id permet de récupérer l'id d'un produit
    let carte = `
    
     <article class="product-card" data-id="${produit.id}">
        <div class="product-image">
        <a href="product.html?id=${produit.id}">
            <img src="${produit.images[0]}" alt="Image de ${produit.title}">
            </a>
        </div>

        <div class="product-info">
            <p class="product-brand">${produit.brand}</p>
            <h3>${produit.title}</h3>

            <p class="product-description">${produit.description}</p>

            <div class="product-meta flex align-center space-between">
                <span class="product-rating">
                    <i class="fa-solid fa-star" aria-hidden="true"></i>
                    ${produit.rating}
                </span>

                <span class="product-stock">${produit.stock} en stock</span>
            </div>

            <p class="product-price">${produit.price} €</p>
        </div>
        
        <div class="favorite-button-wrapper hidden">
            <button class="favorite-button ${classeFavori}" type="button" aria-label="Ajouter ${produit.title} aux favoris">
                <i class="fa-regular fa-heart" aria-hidden="true"></i>
                <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
        </div>
    </article>
`;
    productsContainer.innerHTML += carte;
}

//tri 

document.getElementById("sort-products").addEventListener("change", (event) => {

    let tri = event.target.value;

    let copie = products.slice();

    if (tri == "price-ascending") {
        copie.sort((a, b) => a.price - b.price);
    }
    else if (tri == "price-descending") {
        copie.sort((a, b) => b.price - a.price);
    }
    else if (tri == "rating-ascending") {
        copie.sort((a, b) => a.rating - b.rating);
    }
    else if (tri == "rating-descending") {
        copie.sort((a, b) => b.rating - a.rating);
    }
    else if (tri == "alphabetical") {
        copie.sort((a, b) => a.title.localeCompare(b.title));
    }

    productsContainer.innerHTML = "";

    copie.forEach(produit => {
        createProductCard(produit);
    });

    boutonFavori();

});

// filtrage par marque
document.querySelector('.brand-options').addEventListener('change', (event) => {
    const texte = event.target.value.toLowerCase();
      productsContainer.innerHTML="";
      
    let produitsFiltres = products.filter(p =>
        p.brand.toLowerCase().includes(texte)
    );
    
    produitsFiltres.forEach(produit => {
        
        createProductCard(produit);
        
    });
   boutonFavori();
});

// filtrage par prix maximum 
document.querySelector('#max-price').addEventListener('change', (event) => {
    const prixMaximum = Number(event.target.value);

      productsContainer.innerHTML="";
      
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

// rajoute un évènement sur le cursor pour modifier le prix 
inputPrixMaximum.addEventListener("input",(event) => {
    labelPrixMaximum.textContent = event.target.value + " €";
});




// document.querySelector('.button-primary').addEventListener('click', (event) => {
//     let inputRecherche = event.target.value.toLowerCase();
//     createProductCard(produits.filter((p) => p.brand
// .includes(inputRecherche)));
// });


// recherche par nom de produit
let input = document.getElementById("search-products")

document.querySelector('.button-primary').addEventListener('click', (event) => {

    const texte = input.value.toLowerCase();
    
    productsContainer.innerHTML = "";

    const produitsRecherche = products.filter((p) =>
        p.title.toLowerCase().includes(texte)
    );

    produitsRecherche.forEach(produit => {
        createProductCard(produit);
    });

    boutonFavori();
});