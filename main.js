// ===========================================
//          WEBSITE JS SCRIPT
// ===========================================

// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {

  // -----------------------------
  // 1. INITIAL PAGE SETUP
  // -----------------------------
  // Hide the body until loader finishes
 document.body.style.visibility = "hidden";
document.body.style.visibility = "visible";



  // Get all required elements
  const loader = document.getElementById("loader");
  const content = document.getElementById("content");
  const bar = document.getElementById("progress-bar");
  const text = document.querySelector(".progress-text");
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // -----------------------------
  // 2. PARTICLE BACKGROUND
  // -----------------------------
  const particles = [];
  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 1,
      dy: (Math.random() - 0.5) * 1
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;

      // Wrap around edges
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  // -----------------------------
  // 3. SMOOTH 3-SECOND LOADER
  // -----------------------------
  let progress = 0;
  const totalTime = 3000; // 3 seconds
  const intervalTime = 20;
  const increment = 100 / (totalTime / intervalTime);

  const progressInterval = setInterval(() => {
    progress += increment;
    if (progress > 100) progress = 100;
    bar.style.width = progress + "%";
    text.textContent = Math.floor(progress) + "%";

    if (progress >= 100) {
      clearInterval(progressInterval);
      // Fade loader and show page content
      loader.classList.add("hidden");
      setTimeout(() => {
        loader.style.display = "none";
        document.body.style.visibility = "visible";
      }, 500);
    }
  }, intervalTime);

  // -----------------------------
  // 4. SWIPER INITIALIZATION
  // -----------------------------
  if (typeof Swiper !== "undefined") {
    new Swiper(".mySwiper", {
      loop: true,
      navigation: { nextEl: "#next", prevEl: "#prev" }
    });
  }

  // -----------------------------
  // 5. SELECT ELEMENTS
  // -----------------------------
  const cardList = document.querySelector('.card-list');
  const cartTab = document.querySelector('.cart-tab');
  const cartIcon = document.querySelector('.cart-icon');
  const closeBtn = document.querySelector('.close-btn');
  const cartListContainer = document.querySelector('.cart-list');
  const cartTotal = document.querySelector('.cart-total');
  const cartValue = document.querySelector('.cart-value');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const bars = hamburger?.querySelector('.fa-bars');
  const CloseBtn = document.querySelector('.close');

  // -----------------------------
  // 6. CART OPEN/CLOSE LOGIC
  // -----------------------------
  cartIcon?.addEventListener('click', (e) => {
    e.preventDefault();
    cartTab?.classList.add('cart-tab-active');
  });

  closeBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    cartTab?.classList.remove('cart-tab-active');
  });

  // -----------------------------
  // 7. MOBILE MENU TOGGLE
  // -----------------------------
  hamburger?.addEventListener("click", (e) => {
    e.preventDefault();
    mobileMenu?.classList.add("mobile-menu-active");
  });

  CloseBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    mobileMenu?.classList.remove("mobile-menu-active");
    bars?.classList.add("fa-bars");
  });

  // -----------------------------
  // 8. CART MANAGEMENT
  // -----------------------------
  let productList = [];
  let cartproduct = [];

  const updateTotal = () => {
    let totalPrice = 0;
    let totalQuantity = 0;
    document.querySelectorAll('.item').forEach(item => {
      let qty = parseInt(item.querySelector('.quantity-value').textContent);
      let price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
      totalPrice += price;
      totalQuantity += qty;
    });
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    cartValue.textContent = totalQuantity;
  };

  const addtoCart = (product) => {
    if (cartproduct.find(i => i.id === product.id)) {
      alert("Item already exists!");
      return;
    }
    cartproduct.push(product);
    let quantity = 1;
    let price = parseFloat(product.price.replace('$', ''));

    const cartItem = document.createElement('div');
    cartItem.classList.add('item');
    cartItem.innerHTML = `
      <div class="item-image"><img src="${product.image}" alt="${product.name}"></div>
      <div class="detail"><h4>${product.name}</h4><h4 class="item-total">$${price.toFixed(2)}</h4></div>
      <div class="flex">
        <a href="#" class="quantity-btn minus"><i class="fa-solid fa-minus"></i></a>
        <h4 class="quantity-value">${quantity}</h4>
        <a href="#" class="quantity-btn plus"><i class="fa-solid fa-plus"></i></a>
      </div>
    `;
    cartListContainer.appendChild(cartItem);
    updateTotal();

    const qtyEl = cartItem.querySelector('.quantity-value');
    const totalEl = cartItem.querySelector('.item-total');

    cartItem.querySelector('.plus').addEventListener('click', (e) => {
      e.preventDefault();
      quantity++;
      qtyEl.textContent = quantity;
      totalEl.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotal();
    });

    cartItem.querySelector('.minus').addEventListener('click', (e) => {
      e.preventDefault();
      if (quantity > 1) {
        quantity--;
        qtyEl.textContent = quantity;
        totalEl.textContent = `$${(price * quantity).toFixed(2)}`;
      } else {
        cartItem.classList.add('slide-out');
        setTimeout(() => {
          cartItem.remove();
          cartproduct = cartproduct.filter(i => i.id !== product.id);
          updateTotal();
        }, 300);
      }
      updateTotal();
    });
  };

  // -----------------------------
  // 9. SHOW PRODUCT CARDS
  // -----------------------------
  const showCards = () => {
    if (!cardList) return;
    cardList.innerHTML = "";
    productList.forEach(product => {
      const orderCard = document.createElement('div');
      orderCard.classList.add('order-card');
      orderCard.innerHTML = `
        <div class="card-image"><img src="${product.image}" alt="${product.name}"></div>
        <h4>${product.name}</h4>
        <h4 class="price">${product.price}</h4>
        <a href="#" class="btn cart-btn">Add To Cart</a>
      `;
      orderCard.querySelector('.cart-btn').addEventListener('click', (e) => {
        e.preventDefault();
        addtoCart(product);
      });
      cardList.appendChild(orderCard);
    });
  };

  // -----------------------------
  // 10. INITIALIZE APP (FETCH DATA)
  // -----------------------------
  fetch('product.json')
    .then(res => res.json())
    .then(data => {
      productList = data;
      showCards();
    })
    .catch(err => {
      loader.innerHTML = `<p style="color:red;">Failed to load site!</p>`;
      console.error(err);
    });

}); // end DOMContentLoaded
