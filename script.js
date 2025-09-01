const ITEMS_PER_PAGE = 12;
const CURRENCY = "₹";

const products = [
  {id: 1, name: "Royal Banarasi Silk Lehenga", price: 65000, image: "dresses/1.jpg", category: "Bridal Lehengas", rating: 5},
  {id: 2, name: "Handwoven Chanderi Saree", price: 25000, image: "dresses/2.jpg", category: "Designer Sarees", rating: 4},
  {id: 3, name: "Golden Thread Bridal Lehenga", price: 45000, image: "dresses/3.jpg", category: "Bridal Lehengas", rating: 5},
  {id: 4, name: "Regal Red Wedding Ensemble", price: 52000, image: "dresses/4.jpg", category: "Wedding Collection", rating: 5},
  {id: 5, name: "Pink Silk Wedding Lehenga", price: 48000, image: "dresses/5.jpg", category: "Bridal Lehengas", rating: 4},
  {id: 6, name: "Designer Chanderi Saree", price: 32000, image: "dresses/6.jpg", category: "Designer Sarees", rating: 5},
  {id: 7, name: "Floral Print Anarkali Suit", price: 18000, image: "dresses/7.jpg", category: "Party Wear", rating: 4},
  {id: 8, name: "Royal Blue Silk Lehenga", price: 58000, image: "dresses/8.jpg", category: "Bridal Lehengas", rating: 5},
  {id: 9, name: "Embroidered Georgette Saree", price: 27000, image: "dresses/9.jpg", category: "Designer Sarees", rating: 4},
  {id: 10, name: "Golden Zardozi Kurti Set", price: 22000, image: "dresses/10.jpg", category: "Ethnic Wear", rating: 5},
  {id: 11, name: "Traditional Maroon Lehenga", price: 55000, image: "dresses/11.jpg", category: "Bridal Lehengas", rating: 5},
  {id: 12, name: "Elegant Cream Bridal Set", price: 48000, image: "dresses/12.jpg", category: "Wedding Collection", rating: 4},
  {id: 13, name: "Regal Blue Wedding Saree", price: 42000, image: "dresses/13.jpg", category: "Wedding Collection", rating: 5},
  {id: 14, name: "Vintage Gold Lehenga", price: 58000, image: "dresses/14.jpg", category: "Bridal Lehengas", rating: 5},
  {id: 15, name: "Pearl White Bridal Gown", price: 62000, image: "dresses/15.jpg", category: "Wedding Collection", rating: 5},
  {id: 16, name: "Silk Brocade Saree", price: 36000, image: "dresses/16.jpg", category: "Designer Sarees", rating: 4},
  {id: 17, name: "Classic Red Velvet Lehenga", price: 67000, image: "dresses/17.jpg", category: "Bridal Lehengas", rating: 5},
  {id: 18, name: "Casual Cotton Kurti Set", price: 3500, image: "dresses/18.jpg", category: "Casual Ethnic", rating: 4},
  {id: 19, name: "Indo-Western Crop Top Set", price: 8500, image: "dresses/19.jpg", category: "Indo-Western", rating: 4},
  {id: 20, name: "Silk Banarasi Saree", price: 34000, image: "dresses/20.jpg", category: "Designer Sarees", rating: 5},
  {id: 21, name: "Festive Green Gown", price: 28000, image: "dresses/21.jpg", category: "Festive Collection", rating: 4},
  {id: 22, name: "Traditional Gold Lehenga", price: 70000, image: "dresses/22.jpg", category: "Wedding Collection", rating: 5},
  {id: 23, name: "Chiffon Party Saree", price: 22000, image: "dresses/23.jpg", category: "Party Wear", rating: 4},
  {id: 24, name: "Designer Printed Kurta", price: 12000, image: "dresses/24.jpg", category: "Ethnic Wear", rating: 4},
  {id: 25, name: "Modern Silk Saree", price: 31000, image: "dresses/25.jpg", category: "Designer Sarees", rating: 5},
  {id: 26, name: "Bridal Pink Lehenga", price: 54000, image: "dresses/26.jpg", category: "Bridal Lehengas", rating: 5},
  {id: 27, name: "Casual Ethnic Dress", price: 7999, image: "dresses/27.jpg", category: "Casual Ethnic", rating: 4},
  {id: 28, name: "Red Moon Anarkali Suit", price: 26000, image: "dresses/28.jpg", category: "Party Wear", rating: 5},
  {id: 29, name: "Festive Brocade Lehenga", price: 46000, image: "dresses/29.jpg", category: "Festive Collection", rating: 5},
  {id: 30, name: "Traditional Blue Saree", price: 33000, image: "dresses/30.jpg", category: "Designer Sarees", rating: 4},
];

// Current page variable
let currentPage = 1;

function renderProducts(page = 1) {
  currentPage = page;
  const container = document.querySelector('.pro-container');
  if (!container) return;

  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginated = products.slice(start, start + ITEMS_PER_PAGE);

  container.innerHTML = '';
  paginated.forEach(prod => {
    container.innerHTML += `
      <div class="pro-box">
        <img src="${prod.image}" alt="${prod.name}">
        <div class="pro-desc">
          <span>${prod.category}</span>
          <h5>${prod.name}</h5>
          <div class="stars">${'<i class="fas fa-star"></i>'.repeat(prod.rating)}</div>
          <h4>₹${prod.price.toLocaleString('en-IN')}</h4>
        </div>
        <a href="#" class="product-cart" data-id="${prod.id}"><i class="fal fa-shopping-cart"></i></a>
      </div>
    `;
  });

  // Render pagination with arrows and spacing
  const paginationContainer = document.querySelector('.pagination');
  if (!paginationContainer) return;
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  let paginationHTML = `
    <a href="#" class="pagination-arrow" data-action="prev" ${page === 1 ? 'style="pointer-events:none; opacity:0.5;"' : ''}>&larr;</a>
  `;

  for (let i = 1; i <= totalPages; i++) {
    paginationHTML += `<a href="#" class="page-link${i === page ? ' active' : ''}" data-page="${i}" style="margin: 0 8px;">${i}</a>`;
  }

  paginationHTML += `
    <a href="#" class="pagination-arrow" data-action="next" ${page === totalPages ? 'style="pointer-events:none; opacity:0.5;"' : ''}>&rarr;</a>
  `;

  paginationContainer.innerHTML = paginationHTML;

  // Pagination links event listeners
  document.querySelectorAll('.page-link').forEach(link => {
    link.onclick = e => {
      e.preventDefault();
      renderProducts(parseInt(link.dataset.page));
    };
  });

  // Arrow buttons event listeners
  document.querySelectorAll('.pagination-arrow').forEach(arrow => {
    arrow.onclick = e => {
      e.preventDefault();
      if (arrow.dataset.action === 'prev' && currentPage > 1) {
        renderProducts(currentPage - 1);
      } else if (arrow.dataset.action === 'next' && currentPage < totalPages) {
        renderProducts(currentPage + 1);
      }
    };
  });

  // Add to cart button event listeners
  document.querySelectorAll('.product-cart').forEach(btn => {
    btn.onclick = e => {
      e.preventDefault();
      const id = parseInt(btn.dataset.id);
      const prod = products.find(p => p.id === id);
      if (prod) {
        addToCart(prod);
        showToast(`${prod.name} added to cart`);
      }
    };
  });
}

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const item = cart.find(i => i.id === product.id);
  if (item) {
    item.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const countElem = document.getElementById('cartCount');
  if (countElem) countElem.textContent = count;
}

function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  let toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 500);
  }, 2000);
}

window.addEventListener('DOMContentLoaded', () => {
  if(document.querySelector('.pro-container')) renderProducts(1);
  updateCartCount();
});

window.addEventListener('load', () => {
  if(document.querySelector('.cart tbody')) loadCart();
});

function loadCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const tbody = document.querySelector('.cart tbody');
  if (!tbody) return;

  tbody.innerHTML = '';
  let total = 0;
  cart.forEach((item, idx) => {
    let subtotal = item.price * item.quantity;
    total += subtotal;
    tbody.innerHTML += `
      <tr>
        <td><a href="#" class="remove" data-index="${idx}"><i class="far fa-times-circle"></i></a></td>
        <td><img src="${item.image}" alt="${item.name}"></td>
        <td>${item.name}</td>
        <td>₹${item.price.toLocaleString('en-IN')}</td>
        <td><input type="number" min="1" value="${item.quantity}" class="qty" data-index="${idx}"></td>
        <td>₹${subtotal.toLocaleString('en-IN')}</td>
      </tr>
    `;
  });

  const subtotalElement = document.querySelector('.cart-tot tr:first-child td:last-child');
  const totalElement = document.querySelector('.cart-tot tfoot td:last-child');
  if (subtotalElement) subtotalElement.textContent = `₹ ${total.toLocaleString('en-IN')}`;
  if (totalElement) totalElement.textContent = `₹ ${total.toLocaleString('en-IN')}`;

  document.querySelectorAll('.remove').forEach(btn => {
    btn.onclick = e => {
      e.preventDefault();
      let idx = parseInt(btn.dataset.index);
      cart.splice(idx, 1);
      localStorage.setItem('cart', JSON.stringify(cart));
      loadCart();
      updateCartCount();
    };
  });

  document.querySelectorAll('.qty').forEach(input => {
    input.onchange = e => {
      let idx = parseInt(input.dataset.index);
      let val = parseInt(input.value);
      if (val < 1 || isNaN(val)) val = 1;
      input.value = val;
      cart[idx].quantity = val;
      localStorage.setItem('cart', JSON.stringify(cart));
      loadCart();
      updateCartCount();
    };
  });
}
let bar = document.getElementById('bar');
let nav = document.getElementById('nav');
let close = document.getElementById('close')


    bar.addEventListener('click', () => {
      nav.classList.add('active');
    })


    close.addEventListener('click', () => {
       nav.classList.remove('active');
    })

    
//     document.addEventListener("DOMContentLoaded", () => {
//     const checkoutBtn = document.querySelector(".cart-tot button.normal"); // Proceed to checkout
//     const subtotalElement = document.querySelector("#subtotal");
//     const discountElement = document.querySelector("#discount");
//     const totalElement = document.querySelector("#total");
//     const couponInput = document.querySelector(".coupon input"); // input field inside coupon
//     const applyCouponBtn = document.querySelector(".coupon button"); // button inside coupon

//     let discount = 0; // Default no discount

//     function updateCartTotals() {
//         const cart = JSON.parse(localStorage.getItem("cart")) || [];
//         let subtotalAmount = 0;

//         cart.forEach(item => {
//             subtotalAmount += item.price * item.quantity;
//         });

//         // Apply discount only if valid coupon used
//         const discountAmount = subtotalAmount * discount;
//         const finalTotal = subtotalAmount - discountAmount;

//         if (subtotalElement) subtotalElement.textContent = `$${subtotalAmount.toFixed(2)}`;
//         if (discountElement) discountElement.textContent = `- $${discountAmount.toFixed(2)}`;
//         if (totalElement) totalElement.textContent = `$${finalTotal.toFixed(2)}`;
//     }

//     // Coupon apply
//     if (applyCouponBtn) {
//         applyCouponBtn.addEventListener("click", () => {
//             const enteredCode = couponInput.value.trim();
//             if (enteredCode === "SRISUNDARI") {
//                 discount = 0.05; // 5% discount
//                 alert("🎉 Coupon applied successfully! 5% discount added.");
//             } else {
//                 discount = 0;
//                 alert("❌ Invalid or removed coupon. Discount removed.");
//             }
//             updateCartTotals();
//         });
//     }

//     // Auto-remove discount if coupon field cleared
//     if (couponInput) {
//         couponInput.addEventListener("input", () => {
//             if (couponInput.value.trim() === "") {
//                 discount = 0;
//                 updateCartTotals();
//             }
//         });
//     }

//     // Update totals on load
//     updateCartTotals();

//     if (checkoutBtn) {
//         checkoutBtn.addEventListener("click", () => {
//             const cart = JSON.parse(localStorage.getItem("cart")) || [];

//             if (cart.length === 0) {
//                 alert("Your cart is empty!");
//                 return;
//             }

//             let message = "🛒 *New Order Details*%0A%0A";
//             let subtotalAmount = 0;

//             cart.forEach((item, index) => {
//                 const itemTotal = item.price * item.quantity;
//                 subtotalAmount += itemTotal;
//                 message += `${index + 1}. ${item.name} - Qty: ${item.quantity}%0A`;
//             });

//             const discountAmount = subtotalAmount * discount;
//             const finalTotal = subtotalAmount - discountAmount;

//             message += `%0A*Subtotal:* $${subtotalAmount.toFixed(2)}`;
//             message += `%0A*Discount:* -$${discountAmount.toFixed(2)}`;
//             message += `%0A*Total Payable:* $${finalTotal.toFixed(2)}%0A%0A✅ Order Placed Successfully!`;

//             const phoneNumber = "9390966127"; // Change to your WhatsApp number
//             const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
//             window.open(whatsappURL, "_blank");
//             alert("✅ Order placed successfully! Redirecting to home...");
//             // window.location.href = whatsappURL;

//             // Redirect to homepage after sending (optional)
//             setTimeout(() => {
//                 window.location.href = "index.html"; 
//             }, 1000);
//         });
//     }
// });
document.addEventListener("DOMContentLoaded", () => {
    const checkoutForm = document.querySelector("#checkout-form");
    const subtotalElement = document.querySelector("#subtotal");
    const discountElement = document.querySelector("#discount");
    const totalElement = document.querySelector("#total");
    const couponInput = document.querySelector(".coupon input");
    const applyCouponBtn = document.querySelector(".coupon button");

    let discount = 0;

    function updateCartTotals() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        let subtotalAmount = 0;

        cart.forEach(item => {
            subtotalAmount += item.price * item.quantity;
        });

        const discountAmount = subtotalAmount * discount;
        const finalTotal = subtotalAmount - discountAmount;

        if (subtotalElement) subtotalElement.textContent = `₹${subtotalAmount.toFixed(2)}`;
        if (discountElement) discountElement.textContent = `- ₹${discountAmount.toFixed(2)}`;
        if (totalElement) totalElement.textContent = `₹${finalTotal.toFixed(2)}`;
    }

    // Coupon logic
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener("click", () => {
            const enteredCode = couponInput.value.trim();
            if (enteredCode === "SRISUNDARI") {
                discount = 0.05;
                alert("🎉 Coupon applied successfully! 5% discount added.");
            } else {
                discount = 0;
                alert("❌ Invalid or removed coupon. Discount removed.");
            }
            updateCartTotals();
        });
    }

    if (couponInput) {
        couponInput.addEventListener("input", () => {
            if (couponInput.value.trim() === "") {
                discount = 0;
                updateCartTotals();
            }
        });
    }

    updateCartTotals();

    // Checkout with Shipping Details
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            if (cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            const name = document.querySelector("#name").value.trim();
            const mobile = document.querySelector("#mobile").value.trim();
            const address = document.querySelector("#address").value.trim();

            let message = "🛒 *New Order Details From*%0A%0A";
            message += `\u{1F464} *Name:* ${name}%0A\u{1F4DE} *Mobile:* ${mobile}%0A\u{1F3E0} *Address:* ${address}%0A%0A`;

            let subtotalAmount = 0;
            message +=`Item Details %0A%0A`;
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                subtotalAmount += itemTotal;
                message += `${index + 1}. ${item.name} - Qty: ${item.quantity}%0A`;
            });

            
            const discountAmount = subtotalAmount * discount;
            const finalTotal = subtotalAmount - discountAmount;
            message += `%0A*Subtotal:* ₹${subtotalAmount.toFixed(2)}`;
            message += `%0A*Discount:* -₹${discountAmount.toFixed(2)}`;
            message += `%0A*Total Payable:* ₹${finalTotal.toFixed(2)}%0A%0A`;
            message +=`✅ Order Placed Successfully!`

            const phoneNumber = "9390966127"; // Your WhatsApp number
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

            window.open(whatsappURL, "_blank");
            alert("✅ Order placed successfully! Redirecting to home...");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);
        });
    }
});
