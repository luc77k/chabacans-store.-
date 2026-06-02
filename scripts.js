/* ===================================
   SCROLLS
=================================== */

function scrollToCollection() {

    document
    .getElementById("collection")
    .scrollIntoView({
        behavior: "smooth"
    });

}

function scrollToCategories() {

    document
    .getElementById("categorias")
    .scrollIntoView({
        behavior: "smooth"
    });

}

/* ===================================
   CARRUSEL
=================================== */

const slides =
document.querySelectorAll(".carousel-track img");

const prevBtn =
document.querySelector(".prev");

const nextBtn =
document.querySelector(".next");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

if(slides.length > 0){

    slides[0].classList.add("active");

}

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

function prevSlide(){

    currentSlide--;

    if(currentSlide < 0){

        currentSlide =
        slides.length - 1;

    }

    showSlide(currentSlide);

}

if(nextBtn){

    nextBtn.addEventListener(
        "click",
        nextSlide
    );

}

if(prevBtn){

    prevBtn.addEventListener(
        "click",
        prevSlide
    );

}

setInterval(() => {

    nextSlide();

}, 5000);

/* ===================================
   FILTRO PRODUCTOS
=================================== */

const filterButtons =
document.querySelectorAll(".filter-button");

const productCards =
document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category =
        button.dataset.category;

        productCards.forEach(card => {

            if(

                category === "all" ||

                card.dataset.category === category

            ){

                card.style.display = "flex";

            }

            else{

                card.style.display = "none";

            }

        });

    });

});

/* ===================================
   BOTONES DE CATEGORIA
=================================== */

const categoryButtons =
document.querySelectorAll(".filter-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category =
        button.dataset.category;

        document
        .getElementById("products")
        .scrollIntoView({
            behavior:"smooth"
        });

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

            if(
                btn.dataset.category === category
            ){

                btn.classList.add("active");

            }

        });

        productCards.forEach(card => {

            if(

                card.dataset.category === category

            ){

                card.style.display = "flex";

            }

            else{

                card.style.display = "none";

            }

        });

    });

});

/* ===================================
   CARRITO
=================================== */

let cart = [];

const cartCount =
document.getElementById("cart-count");

const cartItems =
document.getElementById("cart-items");

const cartTotal =
document.getElementById("cart-total");

const cartModal =
document.getElementById("cart");

const cartToggle =
document.querySelector(".cart-toggle");

const closeCart =
document.getElementById("close-cart");

const addButtons =
document.querySelectorAll(".add-to-cart");

/* ===================================
   AÑADIR AL CARRITO
=================================== */

addButtons.forEach(button => {

    button.addEventListener("click",(e)=>{

        const card =
        e.target.closest(".product-card");

        const product = {

            name:
            card.dataset.name,

            price:
            Number(card.dataset.price)

        };

        cart.push(product);

        updateCart();

    });

});

/* ===================================
   ACTUALIZAR CARRITO
=================================== */

function updateCart(){

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        const li =
        document.createElement("li");

        li.innerHTML = `

            <span>

                ${item.name}

            </span>

            <div>

                $${item.price.toLocaleString("es-CO")}

                <button
                    class="remove-item"
                    data-index="${index}"
                >
                    ✕
                </button>

            </div>

        `;

        cartItems.appendChild(li);

    });

    cartCount.textContent =
    cart.length;

    cartTotal.textContent =
    "$" +
    total.toLocaleString("es-CO") +
    " COP";

    activateRemoveButtons();

}

/* ===================================
   ELIMINAR PRODUCTOS
=================================== */

function activateRemoveButtons(){

    document
    .querySelectorAll(".remove-item")
    .forEach(button => {

        button.addEventListener("click",()=>{

            const index =
            button.dataset.index;

            cart.splice(index,1);

            updateCart();

        });

    });

}

/* ===================================
   ABRIR CARRITO
=================================== */

if(cartToggle){

    cartToggle.addEventListener("click",(e)=>{

        e.preventDefault();

        cartModal.classList.remove("hidden");

    });

}

/* ===================================
   CERRAR CARRITO
=================================== */

if(closeCart){

    closeCart.addEventListener("click",()=>{

        cartModal.classList.add("hidden");

    });

}

/* ===================================
   FINALIZAR PEDIDO
=================================== */

const checkoutBtn =
document.getElementById("checkout-btn");

if(checkoutBtn){

    checkoutBtn.addEventListener("click",()=>{

        if(cart.length === 0){

            alert(
                "Tu carrito está vacío."
            );

            return;

        }

        let message =
`🛒 *PEDIDO CHABACAN'S STORE*%0A%0A`;

        let total = 0;

        cart.forEach(item => {

            total += item.price;

            message +=
`• ${item.name} - $${item.price.toLocaleString("es-CO")} COP%0A`;

        });

        message +=
`%0A💰 Total: $${total.toLocaleString("es-CO")} COP`;

        message +=
`%0A%0AHola, quiero realizar este pedido.`;

        const phone =
"573011097000";

        window.open(

            `https://wa.me/${phone}?text=${message}`,

            "_blank"

        );

    });

}

/* ===================================
   ANIMACIÓN HERO
=================================== */

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});