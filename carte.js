
const folderName = "smartphones";
let products;
let productsContainer = document.querySelector("#productsContainer");

// les favoris
function getCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

let carte = getCart();

// Récupérer les produits
fetch(`data/${folderName}/products.json`)
.then(res => res.json())
.then(data => {

    products = data.products;

    
    let produitsCart = products.filter(produit => {
    return carte.find(element => element.id === Number(produit.id));
});
    // Afficher les produits favoris
    produitsCart.forEach(produit => {
        createProductCard(produit);
    });

});

function createProductCard(produit) {

  



    let carte = `
        <article class="product-card " data-id="${produit.id}">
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
                </p>

            </div>

            <div class="favorite-button-wrapper">
                <button class="favorite-button "
                    type="button"
                    aria-label="Ajouter ${produit.title} aux favoris">
                    <i class="fa-regular fa-heart" aria-hidden="true"></i>
                       <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
                </button>
            </div>
        </article>`;

    productsContainer.insertAdjacentHTML("beforeend", carte);
}
