// on récupere l'identifiant du produit
const params = new URLSearchParams(document.location.search)
const productId = params.get("id")
let produitMain = document.querySelector(".product-page")
const folderName = "smartphones";
//chercher le ficher 
fetch(`data/${folderName}/products.json`)
//transforme les donnée en donné manipulable
    .then(res => res.json())
    //récupere toutes les donnée du tableau 
    .then(data => {
        let products = data.products;
        //pour trouver l'id du produit
        let produit = products.find(p => p.id == productId);
       
        console.log(products)
        // let documentTitre = document.getElementById("title")
        // documentTitre.textContent = produit.title + " — La Toile";
        // document.getElementById("listTitle").textContent = produit.title
       
        createMain(produit);
      
    });



function createMain(produit) {
    produitMain.innerHTML = ""
    
    let contentMain = `
    <nav class="product-breadcrumb" aria-label="Fil d’Ariane">
      <ol>
        <li><a href="index.html">Accueil</a></li>
        <li><a href="index.html#produits">Smartphones</a></li>
        <li id="listTitle" aria-current="page">${produit.title}</li>
      </ol>
    </nav>

    <article class="product-layout" aria-labelledby="product-title">
      <section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${produit.images[0]}" alt="${produit.title}, vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="${produit.images[0]}" alt="${produit.title}, vue 1">
          <img src="${produit.images[1]}" alt="${produit.title}, vue 2">
          <img src="${produit.images[2]}" alt="${produit.title}, vue 3">
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${produit.brand}</p>
        <h1 id="product-title">${produit.title}</h1>

        <div class="product-rating" aria-label="Note : ${produit.rating}">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${produit.rating}</span>
        </div>

        <p class="product-price">${produit.price}&nbsp;€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${produit.stock} disponibles</p>
        <p class="product-short-description">${produit.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : ${produit.id}</p>
      </section>
    </article>
 
   
`;
    produitMain.innerHTML += contentMain;
}