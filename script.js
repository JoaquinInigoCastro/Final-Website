window.customAlert = function(message, callback = null) {
    let alertBox = document.getElementById('customAlertBox');
    if (!alertBox) {
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes slideInDownAlert {
                from { transform: translate(-50%, -100%); opacity: 0; }
                to { transform: translate(-50%, 0); opacity: 1; }
            }
            @keyframes fadeOutAlert {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        const html = `
        <div id="customAlertBox" class="position-fixed start-50 translate-middle-x" style="top: 25px; z-index: 1060; display: none;">
            <div class="bg-dark text-white px-4 py-3 rounded shadow-lg d-flex align-items-center border-bottom border-warning border-3" style="min-width: 320px;">
                <i class="bi bi-bell-fill me-3 fs-4 text-warning"></i>
                <span id="customAlertMessage" class="fw-bold"></span>
                <button type="button" class="btn-close btn-close-white ms-auto ps-3" onclick="document.getElementById('customAlertBox').style.display='none'"></button>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
        alertBox = document.getElementById('customAlertBox');
    }
    
    document.getElementById('customAlertMessage').textContent = message;
    alertBox.style.display = 'block';
    alertBox.style.animation = 'slideInDownAlert 0.4s ease-out forwards';
    
    if (window.customAlertTimeout) clearTimeout(window.customAlertTimeout);
    window.customAlertTimeout = setTimeout(() => {
        alertBox.style.animation = 'fadeOutAlert 0.4s ease-out forwards';
        setTimeout(() => { 
            alertBox.style.display = 'none'; 
            if(callback && typeof callback === 'function') callback();
        }, 400);
    }, 2500);
};

if (window.performance && performance.navigation.type === 1) {
    localStorage.removeItem('amt_guest_chat_session');
}

function initAmarWidget() {
    const currentPath = window.location.pathname;
    document.querySelectorAll('.navbar-nav .nav-item').forEach(item => {
        const navLink = item.querySelector('.nav-link');
        if (!navLink) return;
        
        navLink.classList.remove('active');
        
        const href = navLink.getAttribute('href');
        let isActive = false;

        if (href && href !== '#' && currentPath.includes(href)) {
            isActive = true;
        } else if ((currentPath.endsWith('/') || currentPath === '') && href === 'index.html') {
            isActive = true;
        }
        
        const dropdownItems = item.querySelectorAll('.dropdown-item');
        dropdownItems.forEach(dropItem => {
            const dropHref = dropItem.getAttribute('href');
            if (dropHref && dropHref !== '#' && currentPath.includes(dropHref.split('#')[0])) {
                isActive = true;
            }
        });

        if (isActive) {
            navLink.classList.add('active');
        }
    });

    const urlParams = new URLSearchParams(window.location.search);
    const productName = urlParams.get('product');
    
    if (productName) {
        const messageBox = document.getElementById('contactMessage');
        if (messageBox) {
            messageBox.value = "Hi Amar Music Trading!\n\nI would like to place an order for the following item:\n- " + decodeURIComponent(productName) + "\n\nPlease let me know the payment and shipping details. Thank you!";
            messageBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        const checkoutItemName = document.getElementById('checkoutItemName');
        if (checkoutItemName) {
            checkoutItemName.textContent = decodeURIComponent(productName);
        }
    }

    const isGuest = window.appState && window.appState.user && window.appState.user.isGuest;
    const isLogged = window.appState && window.appState.user && !isGuest;

    if (isLogged || isGuest) {
        if (!document.getElementById('floatingWidgetBtn')) {
            const widgetHTML = `
                <button class="floating-widget-btn" id="floatingWidgetBtn">
                    <i class="bi bi-chat-dots-fill"></i>
                </button>
                <div class="chat-feedback-panel" id="chatFeedbackPanel">
                    <div class="widget-header">
                        <h5>Support Center</h5>
                        <button type="button" class="btn-close btn-close-white" id="closeWidgetBtn" aria-label="Close"></button>
                    </div>
                    <div class="widget-tabs">
                        <div class="widget-tab active" data-target="chatContent">Live Chat</div>
                        <div class="widget-tab" data-target="feedbackContent">Feedback</div>
                    </div>
                    <div class="widget-body" id="widgetBody">
                        <div class="widget-content active" id="chatContent">
                            <div class="text-center text-muted mt-2 small">Loading chat...</div>
                        </div>
                        <div class="widget-content" id="feedbackContent">
                            <form id="feedbackForm">
                                <div class="mb-3">
                                    <label class="form-label small fw-bold">How was your experience?</label>
                                    <select class="form-select form-select-sm mb-3">
                                        <option>Excellent</option>
                                        <option>Good</option>
                                        <option>Average</option>
                                        <option>Poor</option>
                                    </select>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label small fw-bold">Any comments?</label>
                                    <textarea class="form-control form-control-sm" rows="3" required></textarea>
                                </div>
                                <button type="submit" class="btn btn-order w-100 btn-sm text-uppercase">Submit Feedback</button>
                            </form>
                        </div>
                    </div>
                    <div class="chat-input-area" id="chatInputArea">
                        <input type="text" class="form-control form-control-sm" id="chatInput" placeholder="Type a message...">
                        <button class="btn btn-order btn-sm" id="sendChatBtn"><i class="bi bi-send-fill"></i></button>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', widgetHTML);
        }

        const floatingWidgetBtn = document.getElementById('floatingWidgetBtn');
        const chatFeedbackPanel = document.getElementById('chatFeedbackPanel');
        const closeWidgetBtn = document.getElementById('closeWidgetBtn');
        const widgetTabs = document.querySelectorAll('.widget-tab');
        const chatInputArea = document.getElementById('chatInputArea');
        const chatInput = document.getElementById('chatInput');
        const sendChatBtn = document.getElementById('sendChatBtn');
        const chatContent = document.getElementById('chatContent');
        const widgetBody = document.getElementById('widgetBody');

        floatingWidgetBtn.addEventListener('click', () => {
            chatFeedbackPanel.classList.toggle('active');
            if (chatFeedbackPanel.classList.contains('active')) {
                scrollToBottom();
            }
        });
        
        closeWidgetBtn.addEventListener('click', () => {
            chatFeedbackPanel.classList.remove('active');
        });

        widgetTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                widgetTabs.forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.widget-content').forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                const targetId = tab.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');

                if(targetId === 'feedbackContent') {
                    chatInputArea.style.display = 'none';
                } else {
                    chatInputArea.style.display = 'flex';
                    scrollToBottom();
                }
            });
        });

        function scrollToBottom() {
            if(widgetBody) widgetBody.scrollTop = widgetBody.scrollHeight;
            if(chatContent) chatContent.scrollTop = chatContent.scrollHeight;
        }

        function getChatKey() {
            if (isLogged) return 'amt_chat_' + window.appState.user.email;
            return 'amt_guest_chat_session'; 
        }

        function getChatLog() {
            const key = getChatKey();
            return JSON.parse(localStorage.getItem(key)) || [];
        }

        function saveChatLog(log) {
            const key = getChatKey();
            localStorage.setItem(key, JSON.stringify(log));
        }

        function renderChatLog() {
            const chatLog = getChatLog();
            let html = `<div class="chat-message bot"><strong>Amar Support:</strong> Hi there! How can we help you today? Feel free to ask about our catalog or your recent orders.</div>`;
            
            chatLog.forEach(msg => {
                if (msg.sender === 'user') {
                    html += `<div class="chat-message user">${msg.text}</div>`;
                } else {
                    html += `<div class="chat-message bot"><strong>Amar Support:</strong> ${msg.text}</div>`;
                }
            });
            
            if (chatContent.dataset.msgCount !== String(chatLog.length)) {
                chatContent.innerHTML = html;
                chatContent.dataset.msgCount = chatLog.length;
                scrollToBottom();
            }
        }

        function sendMessage() {
            const messageText = chatInput.value.trim();
            if (messageText === '') return;

            let chatLog = getChatLog();
            chatLog.push({ sender: 'user', text: messageText, time: new Date().toLocaleTimeString() });
            saveChatLog(chatLog);

            chatInput.value = '';
            renderChatLog();

            setTimeout(() => {
                let currentLog = getChatLog();
                const botReply = "Thank you for your message! Our staffs are currently reviewing your request and will get back to you shortly.";
                currentLog.push({ sender: 'admin', text: botReply, time: new Date().toLocaleTimeString() });
                saveChatLog(currentLog);
                renderChatLog();
            }, 1000);
        }

        sendChatBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') sendMessage();
        });

        renderChatLog();
        if(!window.chatInterval) {
            window.chatInterval = setInterval(renderChatLog, 1500);
        }

        const feedbackForm = document.getElementById('feedbackForm');
        if (feedbackForm && !feedbackForm.dataset.initialized) {
            feedbackForm.dataset.initialized = "true";
            feedbackForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const rating = e.target.querySelector('select').value;
                const comment = e.target.querySelector('textarea').value;
                const userName = window.appState.user.name;
                
                let reviews = JSON.parse(localStorage.getItem('amt_reviews')) || [];
                reviews.push({ rating, comment, user: userName, date: new Date().toLocaleDateString() });
                localStorage.setItem('amt_reviews', JSON.stringify(reviews));

                customAlert('Thank you for your valuable feedback!');
                e.target.reset();
                chatFeedbackPanel.classList.remove('active');
            });
        }
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm && !contactForm.dataset.initialized) {
        contactForm.dataset.initialized = "true";
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = e.target.querySelectorAll('input');
            const message = document.getElementById('contactMessage').value;
            
            const formData = {
                name: inputs[0].value + (inputs[1].value ? ' ' + inputs[1].value : ''),
                phone: inputs[2].value,
                email: inputs[3].value,
                message: message,
                date: new Date().toLocaleDateString()
            };
            
            let forms = JSON.parse(localStorage.getItem('amt_forms')) || [];
            forms.push(formData);
            localStorage.setItem('amt_forms', JSON.stringify(forms));
            
            if(typeof customAlert === 'function') {
                customAlert('Message sent successfully!', () => window.location.reload());
            } else {
                alert('Message sent successfully!');
                window.location.reload();
            }
        });
    }

    if (window.location.hash && window.location.pathname.toLowerCase().includes('amtcatalogue.html')) {
        setTimeout(() => {
            const hashValue = window.location.hash;
            if (hashValue.includes('modalProd')) {
                const targetModal = document.querySelector(hashValue);
                if (targetModal) {
                    const modalInstance = new bootstrap.Modal(targetModal);
                    modalInstance.show();
                }
            }
        }, 150);
    }

    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter && !categoryFilter.dataset.initialized) {
        categoryFilter.dataset.initialized = "true";
        categoryFilter.addEventListener('change', function() {
            const selectedCategory = this.value;
            const sections = document.querySelectorAll('.catalog-section');
            let visibleCount = 0;

            sections.forEach(section => {
                if (selectedCategory === 'all' || section.id === selectedCategory) {
                    section.style.display = 'block';
                    visibleCount += section.querySelectorAll('.catalog-card').length;
                } else {
                    section.style.display = 'none';
                }
            });

            const countDisplay = document.getElementById('productCount');
            if (countDisplay) {
                countDisplay.textContent = visibleCount + ' products';
            }
        });

        if (window.location.hash) {
            const hash = window.location.hash.substring(1);
            const validCategories = ['electric-guitars', 'bass-guitars', 'pianos-keyboards', 'drum-kits', 'audio-peripherals'];
            if (validCategories.includes(hash)) {
                categoryFilter.value = hash;
                categoryFilter.dispatchEvent(new Event('change'));
            }
        }

        document.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', function(e) {
                if (window.location.pathname.toLowerCase().includes('amtcatalogue.html')) {
                    const href = this.getAttribute('href');
                    if (href.includes('#')) {
                        const targetHash = href.split('#')[1];
                        if (categoryFilter.querySelector(`option[value="${targetHash}"]`)) {
                            categoryFilter.value = targetHash;
                            categoryFilter.dispatchEvent(new Event('change'));
                        }
                    } else {
                        categoryFilter.value = 'all';
                        categoryFilter.dispatchEvent(new Event('change'));
                    }
                }
            });
        });
    }

    const carouselElement = document.getElementById('dealCarousel');
    if (carouselElement && !carouselElement.dataset.initialized) {
        carouselElement.dataset.initialized = "true";
        let startX = 0;
        let isDragging = false;

        carouselElement.addEventListener('dragstart', (e) => {
            e.preventDefault();
        });

        carouselElement.addEventListener('mousedown', (e) => {
            if (e.target.closest('button') || e.target.closest('a')) return;
            isDragging = true;
            startX = e.pageX;
            carouselElement.style.cursor = 'grabbing';
        });

        carouselElement.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            carouselElement.style.cursor = 'default';
            const diff = e.pageX - startX;
            
            if (diff > 50) {
                const prevBtn = carouselElement.querySelector('.carousel-control-prev');
                if (prevBtn) prevBtn.click();
            } else if (diff < -50) {
                const nextBtn = carouselElement.querySelector('.carousel-control-next');
                if (nextBtn) nextBtn.click();
            }
        });

        carouselElement.addEventListener('mouseleave', () => {
            if (isDragging) {
                isDragging = false;
                carouselElement.style.cursor = 'default';
            }
        });
    }
}

window.appState = {
    user: JSON.parse(localStorage.getItem('amt_user')) || null,
    cart: JSON.parse(localStorage.getItem('amt_cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('amt_wishlist')) || [],
    orders: JSON.parse(localStorage.getItem('amt_orders')) || []
};

function initEcommerce() {
    updateUI();
    setupAuthListeners();
}

function updateUI() {
    renderAuthUI();
    renderCart();
    renderProfile();
}

function setupAuthListeners() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            
            const allUsers = JSON.parse(localStorage.getItem('amt_all_users')) || [];
            
            const existingUser = allUsers.find(user => user.email === email);
            
            if (existingUser) {
                window.appState.user = { name: existingUser.name, email: existingUser.email, isGuest: false };
                localStorage.setItem('amt_user', JSON.stringify(window.appState.user));
                
                closeModal('authModal');
                updateUI();
                customAlert(`Welcome back, ${existingUser.name}!`);
                
                document.getElementById('loginEmail').value = '';
                
                initAmarWidget();
            } else {
                customAlert('Account not found. Please sign up first!');
            }
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            
            let allUsers = JSON.parse(localStorage.getItem('amt_all_users')) || [];
            
            if (allUsers.some(u => u.email === email)) {
                customAlert('An account with this email already exists.');
                return;
            }

            window.appState.user = { name: name, email: email, isGuest: false };
            localStorage.setItem('amt_user', JSON.stringify(window.appState.user));
            
            allUsers.push({ name: name, email: email, joinDate: new Date().toLocaleDateString() });
            localStorage.setItem('amt_all_users', JSON.stringify(allUsers));

            closeModal('authModal');
            updateUI();
            customAlert('Account created successfully!');
            
            document.getElementById('signupName').value = '';
            document.getElementById('signupEmail').value = '';

            initAmarWidget();
        });
    }
}

function continueAsGuest() {
    window.appState.user = { name: 'Guest', email: 'guest@amarmusic.ph', isGuest: true };
    localStorage.setItem('amt_user', JSON.stringify(window.appState.user));
    
    localStorage.removeItem('amt_guest_chat_session');
    
    closeModal('authModal');
    updateUI();
    customAlert('Continuing as guest. Live chat is now available!');

    initAmarWidget();
}

function handleLogout() {
    window.appState.user = null;
    localStorage.removeItem('amt_user');
    
    const existingWidget = document.getElementById('floatingWidgetBtn');
    const existingPanel = document.getElementById('chatFeedbackPanel');
    if (existingWidget) existingWidget.remove();
    if (existingPanel) existingPanel.remove();
    if (window.chatInterval) {
        clearInterval(window.chatInterval);
        window.chatInterval = null;
    }
    
    closeModal('profileModal');
    updateUI();
    customAlert('Logged out successfully.');
}

function renderAuthUI() {
    const authContainer = document.getElementById('authContainer');
    if (!authContainer) return;

    if (window.appState.user) {
        authContainer.innerHTML = `
            <button class="btn btn-dark px-4 py-2 rounded-pill fw-bold" data-bs-toggle="modal" data-bs-target="#profileModal">
                <i class="bi bi-person-check-fill me-2"></i> ${window.appState.user.name}
            </button>
        `;
    } else {
        authContainer.innerHTML = `
            <button class="btn btn-dark px-4 py-2 rounded-pill fw-bold" data-bs-toggle="modal" data-bs-target="#authModal">
                <i class="bi bi-person-circle me-2"></i> Sign In
            </button>
        `;
    }
}

function addToCart(name, price, img) {
    const safeImg = img || 'https://via.placeholder.com/60';
    window.appState.cart.push({ id: Date.now(), name, price, img: safeImg });
    localStorage.setItem('amt_cart', JSON.stringify(window.appState.cart));
    updateUI();
    
    const offcanvasEl = document.getElementById('cartOffcanvas');
    if (offcanvasEl) {
        const cartCanvas = bootstrap.Offcanvas.getInstance(offcanvasEl) || new bootstrap.Offcanvas(offcanvasEl);
        cartCanvas.show();
    } else {
        customAlert(`${name} added to cart!`);
    }
}

function removeFromCart(id) {
    window.appState.cart = window.appState.cart.filter(item => item.id !== id);
    localStorage.setItem('amt_cart', JSON.stringify(window.appState.cart));
    updateUI();
}

function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const badge = document.getElementById('cartBadge');
    const totalEl = document.getElementById('cartTotal');
    if (!container || !badge || !totalEl) return;

    if (window.appState.cart.length > 0) {
        badge.textContent = window.appState.cart.length;
        badge.classList.remove('d-none');
    } else {
        badge.classList.add('d-none');
    }

    container.innerHTML = '';
    let total = 0;

    if (window.appState.cart.length === 0) {
        container.innerHTML = '<p class="text-muted text-center mt-5">Your cart is empty.</p>';
    } else {
        window.appState.cart.forEach(item => {
            total += item.price;
            container.innerHTML += `
                <div class="d-flex align-items-center mb-3 pb-3 border-bottom">
                    <img src="${item.img}" style="width: 60px; height: 60px; object-fit: cover;" class="rounded me-3">
                    <div class="flex-grow-1">
                        <h6 class="mb-0 fw-bold">${item.name}</h6>
                        <small class="text-muted">₱${item.price.toLocaleString()}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger border-0" onclick="removeFromCart(${item.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            `;
        });
    }
    totalEl.textContent = `₱${total.toLocaleString()}`;
}

function checkoutCart() {
    if (window.appState.cart.length === 0) {
        customAlert("Your cart is empty!");
        return;
    }
    if (!window.appState.user) {
        customAlert("Please sign in or continue as guest to checkout!");
        const cartCanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas'));
        if(cartCanvas) cartCanvas.hide();
        new bootstrap.Modal(document.getElementById('authModal')).show();
        return;
    }

    const cartCanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas'));
    if(cartCanvas) cartCanvas.hide();
    
    window.location.href = 'AMTpayment.html?source=cart';
}

function addToWishlist(name, price, img) {
    if (!window.appState.user) {
        customAlert("Please sign in to use the wishlist!");
        new bootstrap.Modal(document.getElementById('authModal')).show();
        return;
    }
    if (!window.appState.wishlist.some(item => item.name === name)) {
        const safeImg = img || 'https://via.placeholder.com/60';
        window.appState.wishlist.push({ id: Date.now(), name, price, img: safeImg });
        localStorage.setItem('amt_wishlist', JSON.stringify(window.appState.wishlist));
        updateUI();
        customAlert(`${name} added to your wishlist!`);
    } else {
        customAlert(`${name} is already in your wishlist.`);
    }
}

function removeFromWishlist(id) {
    window.appState.wishlist = window.appState.wishlist.filter(item => item.id !== id);
    localStorage.setItem('amt_wishlist', JSON.stringify(window.appState.wishlist));
    updateUI();
}

function renderProfile() {
    if (!window.appState.user) return;

    const nameDisplay = document.getElementById('profileNameDisplay');
    const emailDisplay = document.getElementById('profileEmailDisplay');
    if (nameDisplay) nameDisplay.textContent = window.appState.user.name;
    if (emailDisplay) emailDisplay.textContent = window.appState.user.email;

    const ordersCont = document.getElementById('ordersContainer');
    if (ordersCont) {
        ordersCont.innerHTML = '';
        if (window.appState.orders.length === 0) {
            ordersCont.innerHTML = '<p class="text-muted">No orders placed yet.</p>';
        } else {
            window.appState.orders.forEach(order => {
                let itemsHtml = order.items.map(i => `<small class="d-block text-muted">- ${i.name}</small>`).join('');
                ordersCont.innerHTML += `
                    <div class="list-group-item list-group-item-action mb-2 border rounded">
                        <div class="d-flex w-100 justify-content-between">
                            <h6 class="mb-1 fw-bold">${order.id}</h6>
                            <small class="text-muted">${order.date}</small>
                        </div>
                        ${itemsHtml}
                        <h6 class="mt-2 mb-0 text-success">Total: ₱${order.total.toLocaleString()}</h6>
                    </div>
                `;
            });
        }
    }

    const wishCont = document.getElementById('wishlistContainer');
    if (wishCont) {
        wishCont.innerHTML = '';
        if (window.appState.wishlist.length === 0) {
            wishCont.innerHTML = '<p class="text-muted col-12">Your wishlist is empty.</p>';
        } else {
            window.appState.wishlist.forEach(item => {
                const safeName = item.name.replace(/'/g, "\\'");
                const safeImg = item.img || 'https://via.placeholder.com/60';
                
                wishCont.innerHTML += `
                    <div class="col-md-6 mb-3">
                        <div class="card bg-light border-0 shadow-sm">
                            <div class="card-body p-3 d-flex justify-content-between align-items-center">
                                <div class="pe-2">
                                    <h6 class="fw-bold mb-0 text-truncate" style="max-width: 150px;" title="${item.name}">${item.name}</h6>
                                    <small class="text-muted">₱${item.price.toLocaleString()}</small>
                                </div>
                                <div class="btn-group">
                                    <button class="btn btn-sm btn-outline-success border-0 me-1" onclick="addToCart('${safeName}', ${item.price}, '${safeImg}'); removeFromWishlist(${item.id});" title="Move to Cart">
                                        <i class="bi bi-cart-plus-fill"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger border-0" onclick="removeFromWishlist(${item.id})" title="Remove">
                                        <i class="bi bi-trash3-fill"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            });
        }
    }
}

function closeModal(modalId) {
    const modalEl = document.getElementById(modalId);
    if(modalEl){
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) {
            modalInstance.hide();
        }
    }
}

function initCatalogEnhancements() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (modal.querySelector('.enhanced-modal-btns')) return; 

        const titleEl = modal.querySelector('.modal-title');
        const priceEl = modal.querySelector('.text-danger');
        const imgEl = modal.querySelector('img');
        const orderBtn = modal.querySelector('a[href*="AMTpayment.html"]');

        if (titleEl && priceEl && orderBtn) {
            const name = titleEl.textContent.trim();
            const img = imgEl ? imgEl.src : 'https://via.placeholder.com/60';
            
            const priceText = priceEl.textContent;
            const matches = priceText.match(/₱\s*([0-9,]+)/g);
            let price = 0;
            if (matches && matches.length > 0) {
                const lastMatch = matches[matches.length - 1];
                price = parseInt(lastMatch.replace(/[^0-9]/g, ''), 10);
            }

            const safeName = name.replace(/'/g, "\\'");

            const btnContainer = document.createElement('div');
            btnContainer.className = 'row g-2 mt-2 enhanced-modal-btns';
            btnContainer.innerHTML = `
                <div class="col-6">
                    <button type="button" class="btn btn-success w-100 py-2 fw-bold text-uppercase" style="font-size: 0.85rem;" onclick="addToCart('${safeName}', ${price}, '${img}')">
                        <i class="bi bi-cart-plus-fill me-1"></i> Add to Cart
                    </button>
                </div>
                <div class="col-6">
                    <button type="button" class="btn btn-outline-danger w-100 py-2 fw-bold text-uppercase" style="font-size: 0.85rem;" onclick="addToWishlist('${safeName}', ${price}, '${img}')">
                        <i class="bi bi-heart-fill me-1"></i> Wishlist
                    </button>
                </div>
            `;
            orderBtn.parentNode.insertBefore(btnContainer, orderBtn.nextSibling);
        }
    });

    const cards = document.querySelectorAll('.catalog-card');
    cards.forEach(card => {
        if (card.querySelector('.enhanced-card-btns')) return; 

        const titleEl = card.querySelector('.catalog-footer span');
        const imgEl = card.querySelector('.card-img-top');
        const viewBtn = card.querySelector('.btn-order');

        if (titleEl && viewBtn) {
            const name = titleEl.textContent.trim();
            const img = imgEl ? imgEl.src : 'https://via.placeholder.com/60';
            const targetModalId = viewBtn.getAttribute('data-bs-target');
            
            let price = 0;
            if (targetModalId) {
                const targetModal = document.querySelector(targetModalId);
                if (targetModal) {
                    const priceEl = targetModal.querySelector('.text-danger');
                    if (priceEl) {
                        const priceText = priceEl.textContent;
                        const matches = priceText.match(/₱\s*([0-9,]+)/g);
                        if (matches && matches.length > 0) {
                            const lastMatch = matches[matches.length - 1];
                            price = parseInt(lastMatch.replace(/[^0-9]/g, ''), 10);
                        }
                    }
                }
            }

            const safeName = name.replace(/'/g, "\\'");

            const cardBtnContainer = document.createElement('div');
            cardBtnContainer.className = 'd-flex gap-2 mt-2 mb-2 w-100 enhanced-card-btns';
            cardBtnContainer.innerHTML = `
                <button type="button" class="btn btn-sm btn-outline-success flex-grow-1 fw-bold" onclick="addToCart('${safeName}', ${price}, '${img}')" title="Add to Cart">
                    <i class="bi bi-cart-plus-fill"></i> Add to Cart
                </button>
                <button type="button" class="btn btn-sm btn-outline-danger fw-bold" onclick="addToWishlist('${safeName}', ${price}, '${img}')" title="Add to Wishlist">
                    <i class="bi bi-heart-fill"></i>
                </button>
            `;
            viewBtn.parentNode.insertBefore(cardBtnContainer, viewBtn);
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initAmarWidget();
        initEcommerce();
        initCatalogEnhancements();
    });
} else {
    initAmarWidget();
    initEcommerce();
    initCatalogEnhancements();
}

document.addEventListener('DOMContentLoaded', () => {
    const viewButtons = document.querySelectorAll('button[data-bs-target^="#modalProd"]');
    
    viewButtons.forEach(button => {
        const targetModalId = button.getAttribute('data-bs-target');
        const targetModal = document.querySelector(targetModalId);
        
        if (targetModal) {
            const card = button.closest('.catalog-card');
            
            if (card) {
                const cardImg = card.querySelector('.card-img-top');
                const modalImg = targetModal.querySelector('.modal-body img');
                
                if (cardImg && modalImg) {
                    modalImg.src = cardImg.src;
                }
            }
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        if (link && link.href && link.href.includes('AMTpayment.html')) {
            if (!window.appState || !window.appState.user) {
                e.preventDefault(); 
                customAlert("Please sign in or continue as guest to checkout!");
                
                const authModalEl = document.getElementById('authModal');
                if (authModalEl) {
                    const modalInstance = bootstrap.Modal.getInstance(authModalEl) || new bootstrap.Modal(authModalEl);
                    modalInstance.show();
                }
            }
        }
    });

    if (window.location.pathname.toLowerCase().includes('amtpayment.html')) {
        if (!window.appState || !window.appState.user) {
            alert("Access Denied: Please sign in or continue as guest to access checkout.");
            window.location.href = 'index.html'; 
        }
    }
});