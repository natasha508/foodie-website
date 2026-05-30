let navbar = document.querySelector('.navbar');
let menuIcon = document.querySelector('#menu-icon');
let searchIcon = document.querySelector('#search-icon');
let searchBox = document.querySelector('.search-box');
let searchInput = document.querySelector('#search-input');
let cartIcon = document.querySelector('#cart-icon');
let cart = document.querySelector('.cart');
let closeCart = document.querySelector('#close-cart');
let noResults = document.querySelector('.no-results');

menuIcon.onclick = () => {
    navbar.classList.toggle('active');
    searchBox.classList.remove('active');
    cart.classList.remove('active');
};

searchIcon.onclick = () => {
    searchBox.classList.toggle('active');
    navbar.classList.remove('active');
    cart.classList.remove('active');
    searchInput.focus();
};

// SEARCH FUNCTIONALITY - 100% WORKING
searchInput.addEventListener('keyup', () => {
    let searchValue = searchInput.value.toLowerCase();
    let menuBoxes = document.querySelectorAll('.menu-container .box');
    let found = false;

    menuBoxes.forEach(box => {
        let title = box.querySelector('.product-title').innerText.toLowerCase();
        if (title.includes(searchValue)) {
            box.classList.remove('hide');
            found = true;
        } else {
            box.classList.add('hide');
        }
    });

    if (found) {
        noResults.style.display = 'none';
    } else {
        noResults.style.display = 'block';
    }
});

cartIcon.onclick = () => {
    cart.classList.add('active');
    navbar.classList.remove('active');
    searchBox.classList.remove('active');
};

closeCart.onclick = () => {
    cart.classList.remove('active');
};

window.onscroll = () => {
    navbar.classList.remove('active');
    searchBox.classList.remove('active');
};

// ADD TO CART - 100% WORKING
document.addEventListener('DOMContentLoaded', ready);

function ready() {
    let addCartButtons = document.querySelectorAll('.add-cart');
    addCartButtons.forEach(button => {
        button.addEventListener('click', addCartClicked);
    });
    
    document.querySelector('.btn-checkout').addEventListener('click', () => {
        if(document.querySelectorAll('.cart-box-item').length === 0) {
            alert('Cart khali hai! Pehle kuch add karo.');
        } else {
            alert('Order Placed Successfully! Thank you for ordering with Foodie.');
            document.querySelector('.cart-content').innerHTML = '';
            updateTotal();
            updateCartCount();
            saveCart();
            cart.classList.remove('active');
        }
    });
    
    loadCart();
}

function addCartClicked(event) {
    let button = event.target;
    let productBox = button.closest('.box');
    
    let title = productBox.querySelector('.product-title').innerText;
    let price = productBox.querySelector('.price').innerText;
    let productImg = productBox.querySelector('.product-img').src;

    addProductToCart(title, price, productImg);
    updateTotal();
    updateCartCount();
    cart.classList.add('active');
}

function addProductToCart(title, price, productImg) {
    let cartContent = document.querySelector('.cart-content');
    let cartItemNames = cartContent.querySelectorAll('.cart-product-title');

    for (let i = 0; i < cartItemNames.length; i++) {
        if (cartItemNames[i].innerText === title) {
            alert('Ye item cart me pehle se hai!');
            return;
        }
    }

    let cartShopBox = document.createElement('div');
    cartShopBox.classList.add('cart-box-item');
    
    let cartBoxContent = `
        <img src="${productImg}" alt="${title}" class="cart-img">
        <div class="detail-box">
            <div class="cart-product-title">${title}</div>
            <div class="cart-price">${price}</div>
            <input type="number" value="1" class="cart-quantity" min="1">
        </div>
        <i class='bx bxs-trash-alt cart-remove'></i>`;

    cartShopBox.innerHTML = cartBoxContent;
    cartContent.appendChild(cartShopBox);
    
    cartShopBox.querySelector('.cart-remove').addEventListener('click', removeCartItem);
    cartShopBox.querySelector('.cart-quantity').addEventListener('change', quantityChanged);
    
    saveCart();
}

function removeCartItem(event) {
    event.target.closest('.cart-box-item').remove();
    updateTotal();
    updateCartCount();
    saveCart();
}

function quantityChanged(event) {
    let input = event.target;
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1;
    }
    updateTotal();
    saveCart();
}

function updateTotal() {
    let cartContent = document.querySelector('.cart-content');
    let cartBoxes = cartContent.querySelectorAll('.cart-box-item');
    let total = 0;

    cartBoxes.forEach(cartBox => {
        let priceElement = cartBox.querySelector('.cart-price');
        let quantityElement = cartBox.querySelector('.cart-quantity');
        let price = parseFloat(priceElement.innerText.replace('$', ''));
        let quantity = parseInt(quantityElement.value);
        total += price * quantity;
    });
    
    total = Math.round(total * 100) / 100;
    document.querySelector('.total-price').innerText = '$' + total.toFixed(2);
}

function updateCartCount() {
    let cartContent = document.querySelector('.cart-content');
    let cartBoxes = cartContent.querySelectorAll('.cart-box-item');
    document.querySelector('.cart-counter').innerText = cartBoxes.length;
}

function saveCart() {
    let cartContent = document.querySelector('.cart-content');
    localStorage.setItem('cartItems', cartContent.innerHTML);
}

function loadCart() {
    let cartContent = document.querySelector('.cart-content');
    let savedCart = localStorage.getItem('cartItems');
    
    if (savedCart) {
        cartContent.innerHTML = savedCart;
        
        let removeButtons = cartContent.querySelectorAll('.cart-remove');
        removeButtons.forEach(button => {
            button.addEventListener('click', removeCartItem);
        });
        
        let quantityInputs = cartContent.querySelectorAll('.cart-quantity');
        quantityInputs.forEach(input => {
            input.addEventListener('change', quantityChanged);
        });
        
        updateTotal();
        updateCartCount();
    }
}