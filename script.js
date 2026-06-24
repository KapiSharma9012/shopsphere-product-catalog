// Routing

function showPage(pageId){

    const pages =
    document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    document
    .getElementById(pageId)
    .classList.add("active-page");

    if(pageId === "products"){
        loadProducts();
    }
}

// Products

let allProducts = [];
let cartCount = 0;

// Fetch Products

async function loadProducts(){

    const loader =
    document.getElementById("loader");

    const container =
    document.getElementById(
    "productContainer"
    );

    if(allProducts.length > 0){
        renderProducts(allProducts);
        return;
    }

    loader.style.display = "block";

    try{

        const response =
        await fetch(
        "https://fakestoreapi.com/products"
        );

        if(!response.ok){
            throw new Error(
            "Failed to fetch products"
            );
        }

        const data =
        await response.json();

        allProducts = data;

        renderProducts(allProducts);

    }

    catch(error){

        container.innerHTML = `
        <h2>
        Failed to load products.
        </h2>
        `;

        console.log(error);
    }

    finally{

        loader.style.display =
        "none";
    }
}

// Render Products

function renderProducts(products){

    const container =
    document.getElementById(
    "productContainer"
    );

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

        <div class="product-card">

            <img
            src="${product.image}"
            alt="${product.title}"

            onclick="showDetails(${product.id})">

            <div class="product-info">

                <h3>
                ${product.title}
                </h3>

                <p>
                ${product.category}
                </p>

                <div class="rating">
                    ⭐ ${product.rating.rate}
                    (${product.rating.count})
                </div>

                <div class="price">
                    $${product.price}
                </div>

                <button
                class="add-cart-btn"

                onclick="addToCart()">

                Add To Cart

                </button>

            </div>

        </div>

        `;
    });

    if(products.length === 0){

        container.innerHTML = `
        <h2>
        No Products Found
        </h2>
        `;
    }
}

// Search

function searchProducts(){

    const keyword =
    document
    .getElementById(
    "searchInput"
    )
    .value
    .toLowerCase();

    const filtered =
    allProducts.filter(product =>

        product.title
        .toLowerCase()
        .includes(keyword)

    );

    renderProducts(filtered);
}

// Category Filter

function filterCategory(){

    const category =
    document.getElementById(
    "categoryFilter"
    ).value;

    if(category === "all"){

        renderProducts(allProducts);

        return;
    }

    const filtered =
    allProducts.filter(product =>

        product.category === category

    );

    renderProducts(filtered);
}

// Cart

function addToCart(){

    cartCount++;

    document.getElementById(
    "cartCount"
    ).textContent =
    cartCount;

    alert(
    "Product Added To Cart"
    );
}

// Product Modal

function showDetails(id){

    const product =
    allProducts.find(
    item => item.id === id
    );

    const modal =
    document.getElementById(
    "productModal"
    );

    const modalBody =
    document.getElementById(
    "modalBody"
    );

    modalBody.innerHTML = `

    <img
    src="${product.image}"
    style="
    width:200px;
    display:block;
    margin:auto;
    ">

    <h2>
    ${product.title}
    </h2>

    <p>
    ${product.description}
    </p>

    <br>

    <p>
    Category:
    ${product.category}
    </p>

    <h3>
    Price:
    $${product.price}
    </h3>

    <div class="rating">
        ⭐ ${product.rating.rate}
        (${product.rating.count}
        reviews)
    </div>

    `;

    modal.style.display =
    "block";
}

function closeModal(){

    document
    .getElementById(
    "productModal"
    )
    .style.display = "none";
}

// Theme Toggle

function toggleTheme(){

    document.body
    .classList
    .toggle("light-mode");

    const btn =
    document.getElementById(
    "themeBtn"
    );

    if(
    document.body.classList.contains(
    "light-mode"
    )
    ){
        btn.innerHTML = "☀️";
    }
    else{
        btn.innerHTML = "🌙";
    }
}

// Contact Form

document.addEventListener(
"DOMContentLoaded",
function(){

    const form =
    document.getElementById(
    "contactForm"
    );

    form.addEventListener(
    "submit",
    function(event){

        event.preventDefault();

        const name =
        document
        .getElementById("name")
        .value;

        const email =
        document
        .getElementById("email")
        .value;

        const message =
        document
        .getElementById("message")
        .value;

        if(
            name === "" ||
            email === "" ||
            message === ""
        ){

            alert(
            "Please fill all fields"
            );

            return;
        }

        alert(
        "Message Sent Successfully!"
        );

        form.reset();
    });
});

// Start App

showPage("home");