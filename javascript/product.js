// Product database
const products = {
  f1: {
    name: 'Cosmic Explorer T-Shirt',
    price: 50000,
    image: '../img/products/f1.jpg',
    description: 'The Gildan Ultra Cotton T-Shirt is made from a substantial 6.0 oz. per sq. yd. fabric constructed from 100% cotton.',
    thumbnails: ['../img/products/f1.jpg', '../img/products/f2.jpg', '../img/products/f3.jpg', '../img/products/f4.jpg']
  },
  f2: { name: 'Galaxy Voyager T-Shirt', price: 47000, image: '../img/products/f2.jpg', description: 'Classic fit preshrunk jersey knit provides unmatched comfort.', thumbnails: ['../img/products/f2.jpg', '../img/products/f1.jpg', '../img/products/f3.jpg', '../img/products/f4.jpg'] },
  f3: { name: 'Stellar Orbit T-Shirt', price: 68000, image: '../img/products/f3.jpg', description: 'Featuring a taped neck and shoulder, and a seamless double-needle collar.', thumbnails: ['../img/products/f3.jpg', '../img/products/f1.jpg', '../img/products/f2.jpg', '../img/products/f4.jpg'] },
  f4: { name: 'Astro Spectrum T-Shirt', price: 50000, image: '../img/products/f4.jpg', description: 'Available in a range of colors, it offers the ultimate head-turning package.', thumbnails: ['../img/products/f4.jpg', '../img/products/f1.jpg', '../img/products/f2.jpg', '../img/products/f3.jpg'] },
  f5: { name: 'Lunar Cotton T-Shirt', price: 65000, image: '../img/products/f5.jpg', description: 'The Gildan Ultra Cotton T-Shirt is made from 100% cotton.', thumbnails: ['../img/products/f5.jpg', '../img/products/f6.jpg', '../img/products/f7.jpg', '../img/products/f8.jpg'] },
  f6: { name: 'Nebula Comfort T-Shirt', price: 40000, image: '../img/products/f6.jpg', description: 'Classic fit preshrunk jersey knit for comfort.', thumbnails: ['../img/products/f6.jpg', '../img/products/f5.jpg', '../img/products/f7.jpg', '../img/products/f8.jpg'] },
  f7: { name: 'Unisex Baggy Jean', price: 60000, image: '../img/products/f7.jpg', description: 'Seamless and comfortable unisex jean.', thumbnails: ['../img/products/f7.jpg', '../img/products/f5.jpg', '../img/products/f6.jpg', '../img/products/f8.jpg'] },
  f8: { name: 'Covington Ladies Chefron Top', price: 55000, image: '../img/products/f8.jpg', description: 'Perfect for casual wear with vibrant pants.', thumbnails: ['../img/products/f8.jpg', '../img/products/f5.jpg', '../img/products/f6.jpg', '../img/products/f7.jpg'] },
  n1: { name: 'Style & Co Ladies T-Shirt, Faded Blue', price: 45000, image: '../img/products/n1.jpg', description: 'New arrival with modern design.', thumbnails: ['../img/products/n1.jpg', '../img/products/n2.jpg', '../img/products/n3.jpg', '../img/products/n4.jpg'] },
  n2: { name: 'Style & Co Ladies T-Shirt, Light Grey', price: 45000, image: '../img/products/n2.jpg', description: 'Bold colors and trendy prints.', thumbnails: ['../img/products/n2.jpg', '../img/products/n1.jpg', '../img/products/n3.jpg', '../img/products/n4.jpg'] },
  n3: { name: 'Style & Co Ladies T-Shirt, White', price: 45000, image: '../img/products/n3.jpg', description: 'Comfortable cotton T-shirt for summer.', thumbnails: ['../img/products/n3.jpg', '../img/products/n1.jpg', '../img/products/n2.jpg', '../img/products/n4.jpg'] },
  n4: { name: 'Brooks Brothers Shirt', price: 60000, image: '../img/products/n4.jpg', description: 'Perfect for casual outings.', thumbnails: ['../img/products/n4.jpg', '../img/products/n1.jpg', '../img/products/n2.jpg', '../img/products/n3.jpg'] },
  n5: { name: 'Levi\'s T-Shirt', price: 50000, image: '../img/products/n5.jpg', description: 'Lightweight and breathable T-shirt.', thumbnails: ['../img/products/n5.jpg', '../img/products/n6.jpg', '../img/products/n7.jpg', '../img/products/n8.jpg'] },
  n6: { name: 'Tin Duck Denim Short', price: 35000, image: '../img/products/n6.jpg', description: 'Stylish design for all seasons.', thumbnails: ['../img/products/n6.jpg', '../img/products/n5.jpg', '../img/products/n7.jpg', '../img/products/n8.jpg'] },
  n7: { name: 'Wies Made T-Shirt', price: 70000, image: '../img/products/n7.jpg', description: 'Durable and comfortable T-shirt.', thumbnails: ['../img/products/n7.jpg', '../img/products/n5.jpg', '../img/products/n6.jpg', '../img/products/n8.jpg'] },
  n8: { name: 'Ralph Lauren Shirt', price: 40000, image: '../img/products/n8.jpg', description: 'Trendy and vibrant T-shirt.', thumbnails: ['../img/products/n8.jpg', '../img/products/n5.jpg', '../img/products/n6.jpg', '../img/products/n7.jpg'] }
};

// Cart management
const cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart UI and localStorage
function updateCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalContainer = document.getElementById('cart-total');
  const cartCount = document.getElementById('cart-count');
  const cartCountMobile = document.getElementById('cart-count-mobile');
  const checkoutItems = document.getElementById('checkout-items');
  const checkoutSubtotal = document.getElementById('checkout-subtotal');
  const checkoutTotal = document.getElementById('checkout-total');

  let total = 0;
  let itemCount = 0;

  // Update cart page
  if (cartItemsContainer) {
    cartItemsContainer.innerHTML = '';
    cart.forEach(item => {
      total += item.price * item.quantity;
      itemCount += item.quantity;
      const itemElement = document.createElement('div');
      itemElement.className = 'flex justify-between mb-4';
      itemElement.innerHTML = `
        <span>${item.name} (${item.size})</span>
        <span>${item.quantity} x ₦${item.price.toLocaleString()}</span>
      `;
      cartItemsContainer.appendChild(itemElement);
    });
    cartTotalContainer.textContent = `Total: ₦${total.toLocaleString()}`;
  }

  // Update checkout page
  if (checkoutItems) {
    checkoutItems.innerHTML = '';
    cart.forEach(item => {
      total += item.price * item.quantity;
      itemCount += item.quantity;
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.name} (${item.size})</td>
        <td>${item.quantity}</td>
        <td>$${(item.price * item.quantity).toLocaleString()}</td>
      `;
      checkoutItems.appendChild(row);
    });
    checkoutSubtotal.textContent = `₦${total.toLocaleString()}`;
    checkoutTotal.textContent = `₦${total.toLocaleString()}`;
  }

  // Update cart count
  if (cartCount) cartCount.textContent = itemCount;
  if (cartCountMobile) cartCountMobile.textContent = itemCount;

  localStorage.setItem('cartTotal', total);
}

// Add to cart
function addToCart(productId, quantity = 1, size = '') {
  const product = products[productId];
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId && item.size === size);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      size
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
  alert(`${product.name} (${size || 'No size'}) added to cart!`);
}

// Load product details for sproduct.html
function loadProductDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  const prodetails = document.getElementById('prodetails');

  if (productId && prodetails && products[productId]) {
    const product = products[productId];
    prodetails.setAttribute('data-id', productId);
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('prece').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('MainImg').src = product.image;
    document.getElementById('MainImg').alt = product.name;
    document.getElementById('product-description').textContent = product.description;
    document.querySelector('.small-img-group').innerHTML = product.thumbnails.map((thumb, index) => `
      <div class="small-img-col">
        <img src="${thumb}" width="100%" class="small-img" alt="Product Thumbnail ${index + 1}">
      </div>
    `).join('');
  }
}

// Handle thumbnail clicks
function setupThumbnailClicks() {
  const mainImg = document.getElementById('MainImg');
  const smallImgs = document.getElementsByClassName('small-img');
  if (smallImgs.length > 0 && mainImg) {
    Array.from(smallImgs).forEach(img => {
      img.addEventListener('click', () => {
        mainImg.src = img.src;
        mainImg.alt = img.alt;
      });
    });
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Load product details for sproduct.html
  loadProductDetails();

  // Setup thumbnail clicks
  setupThumbnailClicks();

  // Add to cart buttons
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const productElement = button.closest('.pro') || button.closest('#prodetails');
      const productId = productElement.getAttribute('data-id');

      if (button.closest('#prodetails')) {
        // sproduct.html: Add to cart with size and quantity
        const sizeSelect = document.getElementById('size');
        const quantityInput = document.getElementById('quantity');
        const productSize = sizeSelect ? sizeSelect.value : '';
        const productQuantity = parseInt(quantityInput ? quantityInput.value : 1);

        if (!productSize) {
          alert('Please select a size.');
          return;
        }
        if (productQuantity < 1) {
          alert('Please enter a valid quantity.');
          return;
        }

        addToCart(productId, productQuantity, productSize);
      } else {
        // index.html: Redirect to sproduct.html
        window.location.href = `../html/sproduct.html?id=${productId}`;
      }
    });
  });

  // Redirect to product details on product click
  document.querySelectorAll('.pro').forEach(product => {
    product.addEventListener('click', (e) => {
      if (!e.target.closest('.add-to-cart')) {
        const productId = product.getAttribute('data-id');
        window.location.href = `../html/sproduct.html?id=${productId}`;
      }
    });
  });

  // Update cart UI
  updateCart();
});