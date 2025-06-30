const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}
if (close) {
  close.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}

// Product database for validation
const products = {
  f1: { name: 'Cosmic Explorer T-Shirt', price: 50000, image: '../img/products/f1.jpg' },
  f2: { name: 'Galaxy Voyager T-Shirt', price: 47000, image: '../img/products/f2.jpg' },
  f3: { name: 'Stellar Orbit T-Shirt', price: 68000, image: '../img/products/f3.jpg' },
  f4: { name: 'Astro Spectrum T-Shirt', price: 50000, image: '../img/products/f4.jpg' },
  f5: { name: 'Lunar Cotton T-Shirt', price: 65000, image: '../img/products/f5.jpg' },
  f6: { name: 'Nebula Comfort T-Shirt', price: 40000, image: '../img/products/f6.jpg' },
  f7: { name: 'Unisex Baggy Jean', price: 60000, image: '../img/products/f7.jpg' },
  f8: { name: 'Covington Ladies Chefron Top', price: 55000, image: '../img/products/f8.jpg' },
  n1: { name: 'Style & Co Ladies T-Shirt, fadedBlue', price: 45000, image: '../img/products/n1.jpg' },
  n2: { name: 'Style & Co Ladies T-Shirt, Lightgrey', price: 45000, image: '../img/products/n2.jpg' },
  n3: { name: 'Style & Co Ladies T-Shirt, white', price: 45000, image: '../img/products/n3.jpg' },
  n4: { name: 'Brooks Brothers Shirt', price: 60000, image: '../img/products/n4.jpg' },
  n5: { name: 'Levi`s T-Shirt', price: 50000, image: '../img/products/n5.jpg' },
  n6: { name: 'Tin Duck Denim Short', price: 35000, image: '../img/products/n6.jpg' },
  n7: { name: 'Wies Made T-Shirt', price: 70000, image: '../img/products/n7.jpg' },
  n8: { name: 'Ralph Lauren Shirt', price: 40000, image: '../img/products/n8.jpg' }
};

document.addEventListener('DOMContentLoaded', () => {
  const cartItems = document.getElementById('cart-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartDiscountEl = document.getElementById('cart-discount');
  const cartTotalEl = document.getElementById('cart-total');
  const couponInput = document.getElementById('coupon-code');
  const applyCouponBtn = document.getElementById('apply-coupon');
  const couponMessage = document.getElementById('coupon-message');

  // Load and validate cart from localStorage
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let discount = parseFloat(localStorage.getItem('cartDiscount')) || 0;

  // Filter out invalid items (e.g., smart watch, backpack, laptop)
  cart = cart.filter(item => products[item.id] && item.name === products[item.id].name);
  localStorage.setItem('cart', JSON.stringify(cart));

  // Update cart count
  function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cart-count');
    const cartCountMobile = document.getElementById('cart-count-mobile');
    if (cartCount) cartCount.textContent = count;
    if (cartCountMobile) cartCountMobile.textContent = count;
  }

  // Update cart totals and UI
  function updateCartTotals() {
    let subtotal = 0;
    cart = cart.filter(item => item.quantity > 0 && products[item.id]);
    cartItems.innerHTML = '';

    if (cart.length === 0) {
      cartItems.innerHTML = '<tr><td colspan="6">Your cart is empty.</td></tr>';
    } else {
      cart.forEach(item => {
        const itemSubtotal = item.price * item.quantity;
        subtotal += itemSubtotal;

        const row = document.createElement('tr');
        row.setAttribute('data-id', item.id);
        row.setAttribute('data-size', item.size || '');
        row.innerHTML = `
          <td><a href="#" class="remove-item"><i class="fa-regular fa-circle-xmark"></i></a></td>
          <td><img src="${item.image}" alt="${item.name}"></td>
          <td>${item.name}${item.size ? ' (' + item.size + ')' : ''}</td>
          <td class="price">₦${item.price.toFixed(2)}</td>
          <td><input type="number" value="${item.quantity}" min="1" class="quantity"></td>
          <td class="subtotal">₦${itemSubtotal.toFixed(2)}</td>
        `;
        cartItems.appendChild(row);
      });
    }

    const total = subtotal - discount;
    cartSubtotalEl.textContent = `₦${subtotal.toFixed(2)}`;
    cartDiscountEl.textContent = `₦${discount.toFixed(2)}`;
    cartTotalEl.textContent = `₦${total.toFixed(2)}`;

    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('cartDiscount', discount.toString());
    updateCartCount();
  }

  // Remove item
  cartItems.addEventListener('click', (e) => {
    if (e.target.closest('.remove-item')) {
      e.preventDefault();
      const itemId = e.target.closest('tr').getAttribute('data-id');
      const itemSize = e.target.closest('tr').getAttribute('data-size');
      cart = cart.filter(item => !(item.id === itemId && item.size === itemSize));
      updateCartTotals();
    }
  });

  // Update quantity
  cartItems.addEventListener('input', (e) => {
    if (e.target.classList.contains('quantity')) {
      const itemId = e.target.closest('tr').getAttribute('data-id');
      const itemSize = e.target.closest('tr').getAttribute('data-size');
      const newQuantity = parseInt(e.target.value);
      if (newQuantity < 1) e.target.value = 1;
      const item = cart.find(item => item.id === itemId && item.size === itemSize);
      if (item) item.quantity = Math.max(1, newQuantity);
      updateCartTotals();
    }
  });

  // Apply coupon
  applyCouponBtn.addEventListener('click', () => {
    const couponCode = couponInput.value.trim().toUpperCase();
    if (couponCode === 'SAVE10') {
      discount = 10;
      couponMessage.textContent = 'Coupon applied successfully!';
      couponMessage.style.color = 'green';
    } else {
      discount = 0;
      couponMessage.textContent = 'Invalid coupon code.';
      couponMessage.style.color = 'red';
    }
    updateCartTotals();
  });

  // Initial update
  updateCartTotals();
});

document.addEventListener('DOMContentLoaded', () => {
  const checkoutItems = document.getElementById('checkout-items');
  const checkoutSubtotalEl = document.getElementById('checkout-subtotal');
  const checkoutDiscountEl = document.getElementById('checkout-discount');
  const checkoutTotalEl = document.getElementById('checkout-total');
  const checkoutForm = document.getElementById('checkout-form');
  const payButton = document.getElementById('pay-with-paystack');

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let discount = parseFloat(localStorage.getItem('cartDiscount')) || 0;

  function updateCheckoutSummary() {
    checkoutItems.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
      const itemSubtotal = item.price * item.quantity;
      subtotal += itemSubtotal;

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.name}${item.size ? ' (' + item.size + ')' : ''}</td>
        <td>${item.quantity}</td>
        <td>₦${itemSubtotal.toFixed(2)}</td>
      `;
      checkoutItems.appendChild(row);
    });

    const total = subtotal - discount;
    checkoutSubtotalEl.textContent = `₦${subtotal.toFixed(2)}`;
    checkoutDiscountEl.textContent = `₦${discount.toFixed(2)}`;
    checkoutTotalEl.textContent = `₦${total.toFixed(2)}`;
  }

  function payWithPaystack(email, firstName, lastName, phone, amount) {
    const handler = PaystackPop.setup({
      key: 'pk_test_019cfe0e3f56f81ce1dfea2c1833d7a7d71fd71f',
      email: email,
      amount: amount * 100,
      currency: 'USD',
      metadata: {
        first_name: firstName,
        last_name: lastName,
        phone_number: phone
      },
      callback: function(response) {
        alert('Payment successful! Reference: ' + response.reference);
        verifyTransaction(response.reference);
        localStorage.removeItem('cart');
        localStorage.removeItem('cartDiscount');
        window.location.href = './thank-you.html';
      },
      onClose: function() {
        alert('Payment window closed.');
      }
    });
    handler.openIframe();
  }

  function verifyTransaction(reference) {
    fetch('http://localhost:3000/verify-transaction?reference=' + reference)
      .then(response => response.json())
      .then(data => {
        if (data.status === 'success') {
          console.log('Transaction verified:', data.data);
        } else {
          alert('Transaction verification failed.');
        }
      })
      .catch(error => {
        console.error('Verification error:', error);
        alert('Error verifying transaction.');
      });
  }

  payButton.addEventListener('click', (e) => {
    e.preventDefault();
    if (checkoutForm.checkValidity()) {
      const email = document.getElementById('email').value;
      const firstName = document.getElementById('first-name').value;
      const lastName = document.getElementById('last-name').value;
      const phone = document.getElementById('phone').value;
      const amount = parseFloat(checkoutTotalEl.textContent.replace('$', ''));

      if (!amount || amount <= 0) {
        alert('Cart is empty or total is invalid.');
        return;
      }

      payWithPaystack(email, firstName, lastName, phone, amount);
    } else {
      checkoutForm.reportValidity();
    }
  });

  updateCheckoutSummary();
});

