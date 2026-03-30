function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}
 
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}
 
function initHamburger() {
  const burger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!burger || !mobileMenu) return;
 
  burger.addEventListener('click', function(e) {
    e.stopPropagation();
    var isOpen = burger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
  });
 
  mobileMenu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
 
  document.addEventListener('click', function(e) {
    if (!burger.contains(e.target) && !mobileMenu.contains(e.target)) {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}
 
function setActiveNav() {
  var page = window.location.pathname.split('/').pop() || 'Index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function(link) {
    link.classList.remove('active');
    var href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'Index.html')) {
      link.classList.add('active');
    }
  });
}
 
function createFloatingPaws() {
  var container = document.querySelector('.floating-paws');
  if (!container) return;
  var emojis = ['🐾','🐶','☕','🦴','🐱'];
  for (var i = 0; i < 8; i++) {
    var span = document.createElement('span');
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.left = (Math.random() * 100) + '%';
    span.style.animationDuration = (8 + Math.random() * 10) + 's';
    span.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(span);
  }
}
 
function getCart() {
  try { return JSON.parse(localStorage.getItem('cart')) || []; }
  catch(e) { return []; }
}
 
function saveCartData(cartArray) {
  localStorage.setItem('cart', JSON.stringify(cartArray));
  updateCartBadge();
}
 
function updateCartBadge() {
  var cartArray = getCart();
  var total = cartArray.reduce(function(acc, item) { return acc + item.qty; }, 0);
  document.querySelectorAll('#cartCount').forEach(function(badge) {
    badge.textContent = total;
    badge.style.display = total > 0 ? 'inline-flex' : 'none';
  });
}
 
function addToCart(name, price, emoji) {
  var cartArray = getCart();
  var existing = cartArray.find(function(i) { return i.name === name; });
  if (existing) {
    existing.qty++;
  } else {
    cartArray.push({ name: name, price: Number(price), emoji: emoji, qty: 1 });
  }
  saveCartData(cartArray);
  showToast('🛒 ' + name + ' added to cart!');
}
 
function updateQty(name, delta) {
  var cartArray = getCart();
  var idx = cartArray.findIndex(function(i) { return i.name === name; });
  if (idx === -1) return;
  cartArray[idx].qty += delta;
  if (cartArray[idx].qty <= 0) {
    cartArray.splice(idx, 1);
  }
  saveCartData(cartArray);
}
 
function showToast(message) {
  var container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.style.cssText = 'position:fixed;bottom:1.5rem;right:1.5rem;z-index:9999;display:flex;flex-direction:column;gap:0.5rem;';
    document.body.appendChild(container);
  }
  var toast = document.createElement('div');
  toast.style.cssText = 'background:var(--card-bg);color:var(--text);border:2px solid var(--primary);padding:0.75rem 1.25rem;border-radius:14px;font-family:Quicksand,sans-serif;font-weight:700;font-size:0.9rem;box-shadow:0 6px 20px rgba(0,0,0,0.15);max-width:280px;';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(function() { if (toast.parentNode) toast.remove(); }, 2800);
}
 
function launchConfetti() {
  var colors = ['#e07b54','#6dbf9e','#f5c842','#f5a882','#ff6b6b'];
  for (var i = 0; i < 50; i++) {
    (function(delay) {
      setTimeout(function() {
        var piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = (Math.random() * 100) + 'vw';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = (Math.random() * 10 + 5) + 'px';
        piece.style.height = (Math.random() * 10 + 5) + 'px';
        piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
        piece.style.animationDelay = (Math.random() * 0.5) + 's';
        document.body.appendChild(piece);
        setTimeout(function() { if (piece.parentNode) piece.remove(); }, 3500);
      }, delay);
    })(i * 30);
  }
}
 
var wheelItems = [
  { label:'Puppy Latte',    emoji:'☕', price:150, desc:'A warm espresso with paw art!' },
  { label:'Bone Brownie',   emoji:'🍫', price:145, desc:'Rich chocolate bone-shaped brownie!' },
  { label:'Corgi Crumpet',  emoji:'🧇', price:170, desc:'Fluffy crumpet with honey butter!' },
  { label:'Paw Pancakes',   emoji:'🥞', price:185, desc:'Stack of paw-shaped pancakes!' },
  { label:'Biscuit Basket', emoji:'🍪', price:120, desc:'Assorted dog-themed cookies!' },
  { label:'Barker Brew',    emoji:'🧋', price:165, desc:'Boba milk tea with jelly paws!' },
  { label:'Snuggle Scone',  emoji:'🫐', price:155, desc:'Blueberry scone with clotted cream!' },
  { label:'Fetch Frappe',   emoji:'🥤', price:175, desc:'Iced caramel frappe with whipped cream!' }
];
var isSpinning = false;
var currentRotation = 0;
 
function initSpinWheel() {
  var canvas = document.getElementById('spinWheel');
  if (!canvas) return;
  drawWheel(canvas);
  canvas.addEventListener('click', spinWheel);
  var spinBtn = document.getElementById('spinBtn');
  if (spinBtn) spinBtn.addEventListener('click', spinWheel);
}
 
function drawWheel(canvas) {
  var ctx = canvas.getContext('2d');
  var cx = canvas.width / 2, cy = canvas.height / 2, r = cx - 5;
  var sliceAngle = (2 * Math.PI) / wheelItems.length;
  var colors = ['#e07b54','#f5a882','#6dbf9e','#f5c842','#ff9f7f','#ffd6b8','#b8f0d8','#fff3a3'];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  wheelItems.forEach(function(item, i) {
    var start = i * sliceAngle - Math.PI / 2, end = start + sliceAngle;
    ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,start,end); ctx.closePath();
    ctx.fillStyle = colors[i % colors.length]; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(start + sliceAngle/2);
    ctx.textAlign = 'right'; ctx.fillStyle = '#3a2a1e';
    ctx.font = 'bold 12px Quicksand,sans-serif';
    ctx.fillText(item.emoji + ' ' + item.label, r - 10, 5);
    ctx.restore();
  });
  ctx.beginPath(); ctx.arc(cx,cy,25,0,2*Math.PI);
  ctx.fillStyle='#fff'; ctx.fill(); ctx.strokeStyle='#e07b54'; ctx.lineWidth=3; ctx.stroke();
  ctx.font='18px Arial'; ctx.textAlign='center'; ctx.fillText('🐾',cx,cy+6);
}
 
function spinWheel() {
  if (isSpinning) return;
  isSpinning = true;
  var canvas = document.getElementById('spinWheel');
  var resultDiv = document.getElementById('wheelResult');
  if (resultDiv) resultDiv.classList.remove('show');
  var extra = 1440 + Math.floor(Math.random() * 360);
  var totalRotation = currentRotation + extra;
  currentRotation = totalRotation;
  canvas.style.transform = 'rotate(' + totalRotation + 'deg)';
  setTimeout(function() {
    isSpinning = false;
    var normalized = ((totalRotation % 360) + 360) % 360;
    var sliceAngle = 360 / wheelItems.length;
    var index = Math.floor(((360 - normalized) % 360) / sliceAngle) % wheelItems.length;
    var winner = wheelItems[index];
    if (resultDiv) {
      resultDiv.innerHTML =
        '<div class="result-emoji">' + winner.emoji + '</div>' +
        '<h3>' + winner.label + '</h3>' +
        '<p>' + winner.desc + '</p><br>' +
        '<button class="btn btn-primary" onclick="addToCart(\'' + winner.label.replace(/'/g,"\\'") + '\',' + winner.price + ',\'' + winner.emoji + '\');showToast(\'Added to cart! 🛒\')">🛒 Order This!</button>';
      resultDiv.classList.add('show');
      launchConfetti();
    }
    alert('🎉 The wheel chose: ' + winner.emoji + ' ' + winner.label + '!\n\n"' + winner.desc + '"\n\nEnjoy your surprise order!');
  }, 4200);
}
 
function initMenuFilter() {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var menuCards  = document.querySelectorAll('.menu-card');
  if (!filterBtns.length) return;
  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      filterBtns.forEach(function(b) { b.classList.remove('active'); b.setAttribute('aria-pressed','false'); });
      btn.classList.add('active'); btn.setAttribute('aria-pressed','true');
      var filter = btn.dataset.filter;
      menuCards.forEach(function(card) {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block'; card.style.animation = 'bounceIn 0.4s ease';
        } else { card.style.display = 'none'; }
      });
    });
  });
}
 

function showAlert(id, message, type) {
  var el = document.getElementById(id);
  if (!el) return;
  el.className = 'alert alert-' + type;
  el.textContent = message;
  el.style.display = 'flex';
  setTimeout(function() { el.style.display = 'none'; }, 4500);
}
 

function renderCart() {
  var container  = document.getElementById('cartItems');
  var emptyEl    = document.getElementById('cartEmpty');
  var subtotalEl = document.getElementById('cartSubtotal');
  var totalEl    = document.getElementById('cartTotal');
  var sideSub    = document.getElementById('sideSubtotal');
  var sideTot    = document.getElementById('sideTotal');
  if (!container) return;
 
  var cartArray = getCart();
 
  if (cartArray.length === 0) {
    container.innerHTML = '';
    if (emptyEl)    emptyEl.style.display = 'block';
    if (subtotalEl) subtotalEl.textContent = '₱0.00';
    if (totalEl)    totalEl.textContent    = '₱0.00';
    if (sideSub)    sideSub.textContent    = '₱0.00';
    if (sideTot)    sideTot.textContent    = '₱50.00';
    return;
  }
 
  if (emptyEl) emptyEl.style.display = 'none';
 
  container.innerHTML = cartArray.map(function(item) {
    var safeName  = item.name.replace(/'/g, "\\'");
    var itemTotal = (item.price * item.qty).toFixed(2);
    return (
      '<div class="order-item">' +
        '<div class="order-item-icon">' + item.emoji + '</div>' +
        '<div class="order-item-info"><h4>' + item.name + '</h4>' +
          '<span>₱' + Number(item.price).toFixed(2) + ' each</span></div>' +
        '<div class="qty-controls">' +
          '<button class="qty-btn" onclick="changeQty(\'' + safeName + '\',-1)" aria-label="Decrease">−</button>' +
          '<strong style="min-width:24px;text-align:center">' + item.qty + '</strong>' +
          '<button class="qty-btn" onclick="changeQty(\'' + safeName + '\',1)" aria-label="Increase">+</button>' +
        '</div>' +
        '<div class="order-item-price">₱' + itemTotal + '</div>' +
      '</div>'
    );
  }).join('');
 
  var subtotal = cartArray.reduce(function(acc,i){ return acc + (i.price * i.qty); }, 0);
  var total    = subtotal + 50;
 
  if (subtotalEl) subtotalEl.textContent = '₱' + subtotal.toFixed(2);
  if (totalEl)    totalEl.textContent    = '₱' + total.toFixed(2);
  if (sideSub)    sideSub.textContent    = '₱' + subtotal.toFixed(2);
  if (sideTot)    sideTot.textContent    = '₱' + total.toFixed(2);
}
 
function changeQty(name, delta) {
  updateQty(name, delta);
  renderCart();
}
 

function initCheckout() {
  renderCart();

  var form = document.getElementById('checkoutForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var cartArray = getCart() || [];

    if (cartArray.length === 0) {
      showAlert('checkoutAlert', '🛒 Your cart is empty! Add items from the menu first.', 'error');
      return;
    }

    var nameEl  = document.getElementById('custName');
    var emailEl = document.getElementById('custEmail');
    var phoneEl = document.getElementById('custPhone');
    var addrEl  = document.getElementById('custAddress');
    var payEl   = document.getElementById('payMethod');
    var notesEl = document.getElementById('custNotes');

    var name    = nameEl  ? nameEl.value.trim()  : '';
    var email   = emailEl ? emailEl.value.trim() : '';
    var phone   = phoneEl ? phoneEl.value.trim() : '';
    var address = addrEl  ? addrEl.value.trim()  : '';
    var payment = payEl   ? payEl.value          : 'cash';
    var notes   = notesEl ? notesEl.value.trim() : '';

    if (!name) {
      showAlert('checkoutAlert', '⚠️ Please enter your full name.', 'error');
      if (nameEl) nameEl.focus();
      return;
    }

    var subtotal = cartArray.reduce(function(acc, i) {
      return acc + (i.price * i.qty);
    }, 0);

    var deliveryFee = 50;
    var total = subtotal + deliveryFee;

    var order = {
      id: 'ORD-' + Date.now(),
      name: name,
      email: email,
      phone: phone,
      address: address,
      payment: payment,
      notes: notes,
      items: cartArray.slice(),
      subtotal: subtotal,
      delivery: deliveryFee,
      total: total,
      date: new Date().toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    };

    localStorage.setItem('lastOrder', JSON.stringify(order));
    localStorage.removeItem('cart');

    updateCartBadge();

    window.location.href = 'Purchased.html';
  });
}
 

function initPurchased() {
  var orderEl    = document.getElementById('orderDetails');
  var customerEl = document.getElementById('customerName');
  if (!orderEl) return;
 
  var order = null;
  try { order = JSON.parse(localStorage.getItem('lastOrder')); } catch(e) { order = null; }
 
  if (!order) {
    orderEl.innerHTML =
      '<p style="color:var(--text-muted);text-align:center">No recent order found. ' +
      '<a href="Menu.html" style="color:var(--primary);font-weight:700">Browse our menu!</a></p>';
    return;
  }
 
  if (customerEl) customerEl.textContent = order.name;
 
  var paymentLabels = { cash:'💵 Cash on Delivery', gcash:'📱 GCash', card:'💳 Credit / Debit Card', maya:'🐾 Maya' };
 
  var itemsHTML = order.items.map(function(i) {
    return (
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem">' +
        '<span>' + i.emoji + ' ' + i.name + ' <span style="color:var(--text-muted)">×' + i.qty + '</span></span>' +
        '<strong>₱' + (i.price * i.qty).toFixed(2) + '</strong>' +
      '</div>'
    );
  }).join('');
 
  orderEl.innerHTML =
    '<div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">' +
      '<span style="color:var(--text-muted)">Order ID</span><strong>' + order.id + '</strong></div>' +
    '<div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">' +
      '<span style="color:var(--text-muted)">Customer</span><strong>' + order.name + '</strong></div>' +
    '<div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">' +
      '<span style="color:var(--text-muted)">Date</span><strong>' + order.date + '</strong></div>' +
    (order.payment ? '<div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">' +
      '<span style="color:var(--text-muted)">Payment</span><strong>' + (paymentLabels[order.payment] || order.payment) + '</strong></div>' : '') +
    '<hr style="border:none;border-top:1px dashed var(--border);margin:0.75rem 0">' +
    itemsHTML +
    '<hr style="border:none;border-top:1px dashed var(--border);margin:0.75rem 0">' +
    '<div style="display:flex;justify-content:space-between;margin-bottom:0.3rem">' +
      '<span style="color:var(--text-muted)">Subtotal</span><span>₱' + order.subtotal.toFixed(2) + '</span></div>' +
    '<div style="display:flex;justify-content:space-between;margin-bottom:0.3rem">' +
      '<span style="color:var(--text-muted)">Delivery</span><span>₱50.00</span></div>' +
    '<div style="display:flex;justify-content:space-between;font-size:1.15rem;font-weight:800;color:var(--primary);margin-top:0.5rem">' +
      '<span>Total</span><span>₱' + order.total.toFixed(2) + '</span></div>';
 
  launchConfetti();
}
 

function toggleAuthForm(show) {
  var loginSection  = document.getElementById('loginSection');
  var signupSection = document.getElementById('signupSection');
  if (!loginSection || !signupSection) return;
  if (show === 'signup') {
    loginSection.style.display  = 'none';
    signupSection.style.display = 'block';
  } else {
    loginSection.style.display  = 'block';
    signupSection.style.display = 'none';
  }
}
 

function initAuth() {
  var loginForm  = document.getElementById('loginForm');
  var signupForm = document.getElementById('signupForm');
 
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var email    = document.getElementById('email').value.trim();
      var password = document.getElementById('password').value;
      if (!email || !password) { showAlert('loginAlert','⚠️ Please fill in all fields.','error'); return; }
 
      var users = [];
      try { users = JSON.parse(localStorage.getItem('users') || '[]'); } catch(err) { users = []; }
      var user = users.find(function(u){ return u.email === email && u.password === password; });
 
      if (user) {
        localStorage.setItem('loggedIn', JSON.stringify(user));
        showAlert('loginAlert','🐾 Welcome back, ' + user.name + '!','success');
        setTimeout(function(){ window.location.href='Index.html'; }, 1500);
      } else {
        showAlert('loginAlert','❌ Invalid email or password.','error');
        loginForm.classList.add('shake');
        setTimeout(function(){ loginForm.classList.remove('shake'); }, 500);
      }
    });
  }
 
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var name     = document.getElementById('signupName').value.trim();
      var email    = document.getElementById('signupEmail').value.trim();
      var password = document.getElementById('signupPassword').value;
      var confirm  = document.getElementById('confirmPassword').value;
 
      if (!name||!email||!password||!confirm){ showAlert('signupAlert','⚠️ Please fill in all fields.','error'); return; }
      if (password !== confirm)              { showAlert('signupAlert','❌ Passwords do not match.','error'); return; }
      if (password.length < 6)              { showAlert('signupAlert','❌ Password must be at least 6 characters.','error'); return; }
 
      var users = [];
      try { users = JSON.parse(localStorage.getItem('users') || '[]'); } catch(err) { users = []; }
      if (users.find(function(u){ return u.email === email; })) {
        showAlert('signupAlert','❌ Email already registered.','error'); return;
      }
      users.push({ name:name, email:email, password:password });
      localStorage.setItem('users', JSON.stringify(users));
      showAlert('signupAlert','✅ Account created! Redirecting to login...','success');
      setTimeout(function(){ window.location.href='Login.html'; }, 1500);
    });
  }
}
 

function initReservation() {
  var form = document.getElementById('reservationForm');
  if (!form) return;
  var dateInput = document.getElementById('resDate');
  if (dateInput) dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);
 
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var name   = document.getElementById('resName').value.trim();
    var date   = document.getElementById('resDate').value;
    var time   = document.getElementById('resTime').value;
    var guests = document.getElementById('resGuests').value;
    var petEl  = document.getElementById('resPet');
    var pet    = petEl ? petEl.value.trim() : '';
 
    if (!name||!date||!time||!guests){ showAlert('resAlert','⚠️ Please fill in all required fields.','error'); return; }
 
    var reservations = [];
    try { reservations = JSON.parse(localStorage.getItem('reservations') || '[]'); } catch(err) { reservations=[]; }
    var id = 'RES-' + Date.now();
    reservations.push({ id:id, name:name, date:date, time:time, guests:guests, pet:pet });
    localStorage.setItem('reservations', JSON.stringify(reservations));
 
    document.getElementById('confirmName').textContent   = name;
    document.getElementById('confirmDate').textContent   = date;
    document.getElementById('confirmTime').textContent   = time;
    document.getElementById('confirmGuests').textContent = guests;
    document.getElementById('confirmId').textContent     = id;
 
    document.getElementById('resFormSection').style.display = 'none';
    document.getElementById('resConfirm').style.display     = 'block';
    launchConfetti();
    alert('🐾 Reservation Confirmed!\n\nName: '+name+'\nDate: '+date+'\nTime: '+time+'\nGuests: '+guests+(pet?'\nPet: '+pet:'')+'\n\nSee you at Pups & Cups! 🐶☕');
  });
}
 

function logout() {
  localStorage.removeItem('loggedIn');
  window.location.href = 'Login.html';
}
 

function updateUserDisplay() {
  var user = null;
  try { user = JSON.parse(localStorage.getItem('loggedIn')); } catch(e) { user=null; }
  document.querySelectorAll('#userDisplay').forEach(function(el){ el.textContent = user ? '👤 '+user.name.split(' ')[0] : ''; });
  document.querySelectorAll('#logoutBtn').forEach(function(el){ el.style.display = user ? 'inline-flex' : 'none'; });
  document.querySelectorAll('#loginBtn').forEach(function(el){ el.style.display = user ? 'none' : 'inline-flex'; });
}
 
document.addEventListener('DOMContentLoaded', function() {
  initTheme();
  initHamburger();
  setActiveNav();
  createFloatingPaws();
  updateCartBadge();
  updateUserDisplay();
  initSpinWheel();
  initMenuFilter();
  initAuth();
  initReservation();
  initCheckout();
  initPurchased();
 
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
 
  document.querySelectorAll('#logoutBtn').forEach(function(btn){
    btn.addEventListener('click', logout);
  });
});