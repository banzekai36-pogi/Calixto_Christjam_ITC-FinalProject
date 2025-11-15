// Cart functionality
let cart = [];
let total = 0;

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');

    cartCount.textContent = cart.length;

    cartItems.innerHTML = '';
    cart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.innerHTML = `
            <p>${item.name} - ₱${item.price}</p>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItems.appendChild(itemDiv);
    });

    totalPrice.textContent = total;
}

function addToCart(itemName, itemPrice) {
    cart.push({ name: itemName, price: parseInt(itemPrice) });
    total += parseInt(itemPrice);
    updateCartDisplay();
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCartDisplay();
}

// Modal functionality
const modal = document.getElementById('cart-modal');
const cartBtn = document.getElementById('cart-btn');
const closeBtn = document.getElementsByClassName('close')[0];

cartBtn.onclick = function() {
    modal.style.display = 'block';
}

closeBtn.onclick = function() {
    modal.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Add to cart event listeners
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const itemName = this.getAttribute('data-item');
        const itemPrice = this.getAttribute('data-price');
        addToCart(itemName, itemPrice);
    });
});

// Checkout functionality
document.getElementById('checkout-btn').addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
    } else {
        alert(`Thank you for your order! Total: ₱${total}`);
        cart = [];
        total = 0;
        updateCartDisplay();
        modal.style.display = 'none';
    }
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Hero image animation
const heroImg = document.getElementById('hero-img');
let rotation = 0;

function animateHeroImage() {
    rotation += 0.5;
    heroImg.style.transform = `rotate(${rotation}deg)`;
    requestAnimationFrame(animateHeroImage);
}

animateHeroImage();
