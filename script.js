document.addEventListener('DOMContentLoaded', () => {
    
    // === 1. БАЗА ДАННЫХ И МОК-ДАННЫЕ ===
    
    const productData = [
        { 
          id: 1, 
          code: 'ANV15-51',
          name: "Ноутбук Acer Nitro V 15 15.6'' / 32 Гб / SSD 1000 Гб / Win 11 Pro", 
          price: 669899, 
          desc: "Высокопроизводительный игровой ноутбук с 32 Гб ОЗУ и SSD 1000 Гб. Идеально подходит для геймеров и профессионалов, нуждающихся в мощности и быстродействии. Стильный дизайн и эффективная система охлаждения.", 
          img: 'https://resources.cdn-kaspi.kz/img/m/p/heb/hf9/86306884386846.jpg?format=gallery-large', 
          specs: { 
              Процессор: 'Intel Core i7', Память: '32 GB DDR5', Накопитель: '1000 GB SSD', 
              Видеокарта: 'NVIDIA GeForce RTX 4060', Дисплей: '15.6" IPS 144Hz', ОС: 'Windows 11 Pro'
          } 
        },
        { 
          id: 2, 
          code: 'P17PM-1024',
          name: "Смартфон Apple iPhone 17 Pro Max 1024Gb оранжевый", 
          price: 1100166, 
          desc: "Новейшее воплощение инноваций и стиля от Apple. Флагман с максимальным объемом памяти, улучшенной камерой и новым процессором.", 
          img: 'https://resources.cdn-kaspi.kz/img/m/p/p24/p88/64170090.png?format=gallery-large', 
          specs: { 
              Память: '1024 GB', Дисплей: '6.7" Super Retina XDR', Камера: 'Тройная 68MP+32MP+12MP', 
              Цвет: 'Оранжевый', ОС: 'iOS 19', Сеть: '5G'
          } 
        },
        { 
          id: 3, 
          code: 'MW123',
          name: "Ноутбук Apple MacBook Air 13 2025 / 16 Гб / SSD 256 Гб / macOS", 
          price: 517853, 
          // Описание на основе Снимка экрана (21).jpg
          desc: "Представлен Apple MacBook Air 13 2025 — ультрабук, который сочетает в себе высокую производительность, изящный дизайн и долговечность. Этот ноутбук станет идеальным спутником для студентов, профессионалов и всех, кто ценит компактность и высокую производительность в одном устройстве. Рекомендуется использовать с экосистемой Apple.", 
          img: 'https://resources.cdn-kaspi.kz/img/m/p/pab/pc3/35723922.jpg?format=gallery-large', 
          // Характеристики на основе Снимка экрана (19).png и (20).png
          specs: { 
              Тип: 'Ультрабук', ОС: 'macOS', 
              'Диагональ экрана': '13.6 дюйм', 'Разрешение экрана': '2560x1664', 
              Процессор: 'Apple M4 (8 ядер)', Память: '16.0 ГБ', 'Объем SSD': '256.0 ГБ', 
              'Тип видеоадаптера': 'встроенная (Apple M4 GPU)', 'Автономная работа': '18.0 ч',
              Вес: '1.24 кг' 
          } 
        },
        { 
          id: 4, 
          code: '106382396',
          name: "Наушники Apple AirPods Pro 2nd generation белый", 
          price: 111505, 
          // Описание на основе Снимка экрана (18).jpg
          desc: "AirPods Pro 2 поколения оснащены новым чипом H2, который обеспечивает улучшенное шумоподавление. Встроенные аккумуляторы обеспечивают до 6 часов воспроизведения музыки и до 30 часов с подзарядкой в кейсе. Быстрая зарядка за 5 минут дает час работы. Поддержка Spatial Audio.", 
          img: 'https://resources.cdn-kaspi.kz/img/m/p/hb7/h5e/64511113199646.jpg?format=gallery-large', 
          // Характеристики на основе Снимка экрана (16).png и (17).png
          specs: { 
              Назначение: 'для любых задач', Подключение: 'беспроводное', 
              'Система активного шумоподавления': 'Да', 'Версия Bluetooth': '5.3', 
              'Время работы (наушники)': '6 часов', 'Время работы (с футляром)': '30 часов', 
              Разъем: 'Lightning', 'Радиус действия': '10.0 м',
              'Комплектация': 'наушники, зарядный кейс, кабель, 4 сменных амбушюра'
          } 
        },
        { 
          id: 5, 
          code: '115269355',
          name: "Power Bank 20000", 
          price: 11990, 
          // Описание на основе Снимка экрана (15).png
          desc: "Внешний аккумулятор Solar Power Bank TNZ-1205 ёмкостью 20000 мАч. Имеет 3 USB порта (USB Type-C, Lightning, USB) и поддержку солнечной зарядки. Надежный корпус из пластика.", 
          img: 'https://resources.cdn-kaspi.kz/img/m/p/h14/h3f/84902649200670.jpg?format=gallery-large', 
          // Характеристики на основе Снимка экрана (15).png
          specs: { 
              Емкость: '20000.0 мАч', 'Макс. выходной ток': '2.0 А', 
              'Число портов': '3', 'Тип аккумулятора': 'Li-Polymer', 
              'Поддержка быстрой зарядки': 'Да', 'Солнечная батарея': 'Да', 
              Назначение: 'для смартфона', 'Материал корпуса': 'пластик' 
          } 
        },
        { 
          id: 6, 
          code: 'MCHOSE-G75',
          name: "Клавиатура MCHOSE G75 Pro черный", 
          price: 31899, 
          desc: "Механическая клавиатура MCHOSE G75 Pro идеально подходит для геймеров и офисных работников. Имеет RGB-подсветку и высокую частоту опроса.", 
          img: 'https://resources.cdn-kaspi.kz/img/m/p/pe0/pad/46342527.jpg?format=gallery-large', 
          specs: { 
              Тип: 'Механическая', Свитчи: 'Gateron Pro', 
              Подсветка: 'RGB', Подключение: 'Проводное/Беспроводное', Формат: '75%', 
              Раскладка: 'RU/EN'
          } 
        },
        { 
          id: 7, 
          code: '129672957',
          name: "Смарт-часы Apple Watch SE GPS Gen.2 2024 S/M 40 мм черный-черный", 
          price: 125057, 
          // Описание на основе Снимка экрана (14).jpg
          desc: "Размер корпуса - 40 мм. Время работы в активном режиме до 16 часов. Датчики GPS с функцией автоматического определения падения, экстренного вызова и использованием карт графических сервисов. Уведомления с просмотром и ответом.", 
          img: 'https://resources.cdn-kaspi.kz/img/m/p/p00/p18/7079036.png?format=gallery-large', 
          // Характеристики на основе Снимка экрана (13).png
          specs: { 
              Тип: 'Умные-часы', ОС: 'Watch OS', 
              'Размер корпуса': '40 мм', 'Взаимодействие со смартфоном': 'звонки, управление музыкой, камерой', 
              'Мониторинг': 'сна, калорий, активности', 'Датчики': 'акселерометр, гироскоп, снятия с руки', 
              'Поддержка мобильных устройств': 'iOS' 
          } 
        },
        { 
          id: 8, 
          code: '121204133',
          name: "Мышь Attack Shark X11 белый", 
          price: 10889, 
          // Описание на основе Снимка экрана (12).png
          desc: "Беспроводная геймерская мышь Attack Shark X11 с оптическим сенсором, высоким разрешением и возможностью программирования клавиш. Имеет зарядную док-станцию с подсветкой. Идеальна для правой руки.", 
          img: 'https://resources.cdn-kaspi.kz/img/m/p/h17/h4b/86488992579614.jpg?format=gallery-large', 
          // Характеристики на основе Снимка экрана (12).png
          specs: { 
              'Тип подключения': 'беспроводное (Bluetooth, USB)', 'Разрешение сенсора': '22000.0 dpi', 
              'Тип сенсора': 'оптический светодиодный', 'Кол-во клавиш': '5', 
              'Частота опроса': '1000.0 Гц', 'Вес': '63.0 г',
              'Дизайн': 'для правой руки', 'Игровая': 'Да'
          } 
        },
    ];
    
    // Мок-данные для отзывов (для работы product.html)
    const initialReviews = {
        1: [ { id: 101, author: "Нурлан С.", rating: 5, text: "Отличный ноутбук для игр!", date: "10.12.2025" } ],
        3: [ { id: 301, author: "Ермек Ж.", rating: 5, text: "Очень легкий и быстрый для работы.", date: "01.12.2025" } ]
    };
    
    // Утилиты LocalStorage (оставляем как было)
    const defaultUser = {
        name: "Азамат Азаматов", city: "Алматы", phone: "+7 777 123 45 67", address: "Абая 10, кв 5", cartTotal: 0, cartCount: 0,
        cartItems: [] 
    };

    function loadUserData() {
        const storedData = localStorage.getItem('userDB');
        const user = storedData ? JSON.parse(storedData) : defaultUser;
        if (!user.cartItems) { user.cartItems = []; user.cartCount = 0; user.cartTotal = 0; }
        return user;
    }
    function saveUserData(data) {
        localStorage.setItem('userDB', JSON.stringify(data));
    }
    
    function loadReviewsData() {
        const storedReviews = localStorage.getItem('productReviews');
        if (!storedReviews) {
            localStorage.setItem('productReviews', JSON.stringify(initialReviews));
            return initialReviews;
        }
        return JSON.parse(storedReviews);
    }
    function saveReviewsData(data) {
        localStorage.setItem('productReviews', JSON.stringify(data));
    }

    // ГЛОБАЛЬНЫЕ ФУНКЦИИ
    window.goToProduct = function(productId) {
        window.location.href = `product.html?id=${productId}`;
    };
    
    window.goBack = function() {
        window.history.back();
    };

    // === 2. ЛОГИКА СТРАНИЦЫ ТОВАРА (Product.html) ===
    if (document.getElementById('product-details')) {
        const user = loadUserData();
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = productData.find(p => p.id === productId); 
        
        // **ЛОГИКА ТАБОВ KASPI**
        function setupTabs() {
            const tabsContainer = document.querySelector('.kaspi-tabs');
            if (!tabsContainer) return;

            tabsContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('tab-btn')) {
                    const tabName = e.target.dataset.tab;
                    
                    // Сброс активного состояния
                    document.querySelectorAll('.kaspi-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
                    document.querySelectorAll('.kaspi-tabs .tab-pane').forEach(pane => pane.style.display = 'none');

                    // Установка активного состояния
                    e.target.classList.add('active');
                    const activePane = document.getElementById(`content-${tabName}`);
                    if (activePane) activePane.style.display = 'block';
                }
            });
        }
        setupTabs();

        function renderSpecs(specs) {
            const specsList = document.getElementById('product-specs-list');
            if (!specsList) return;
            specsList.innerHTML = '';
            
            for (const key in specs) {
                const row = document.createElement('div');
                row.innerHTML = `<span>${key}:</span> <b>${specs[key]}</b>`;
                specsList.appendChild(row);
            }
        }

        function loadProductPage() {
            if (!product) {
                document.getElementById('product-details').innerHTML = '<h2>Товар не найден.</h2>';
                return;
            }

            document.getElementById('page-title').innerText = product.name;
            document.getElementById('product-title').innerText = product.name;
            document.getElementById('product-code').innerText = product.code || 'N/A';
            document.getElementById('product-img').src = product.img;
            document.getElementById('product-price').innerText = `${product.price.toLocaleString()} ₸`;
            
            // Загрузка контента табов
            document.getElementById('product-desc').innerHTML = product.desc.replace(/\n/g, '<br>'); // Поддержка переносов
            renderSpecs(product.specs);
            
            // Логика кнопок
            const cartBtn = document.getElementById('add-to-cart-btn');
            if (cartBtn) cartBtn.onclick = () => addToCart(product); 
            
            const buyNowBtn = document.getElementById('buy-now-btn');
            if (buyNowBtn) buyNowBtn.onclick = () => {
                addToCart(product, false); 
                window.location.href = 'payment.html';
            };
        }

        loadProductPage();
    }


    // === 3. ОБЩИЙ ФУНКЦИОНАЛ (Корзина, Темы и т.д.) ===

    // ФУНКЦИЯ: Добавление товара в корзину
    window.addToCart = function(product, openCart = true) {
        let user = loadUserData();
        const existingItem = user.cartItems.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            let productToAdd = productData.find(p => p.id === product.id) || product; 
            user.cartItems.push({
                id: productToAdd.id,
                name: productToAdd.name,
                price: productToAdd.price,
                img: productToAdd.img,
                quantity: 1
            });
        }
        
        user.cartCount = user.cartItems.reduce((sum, item) => sum + item.quantity, 0);
        user.cartTotal = user.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        saveUserData(user);
        updateCartNav();
        updateMiniCart(); 

        if (openCart) {
            setTimeout(toggleMiniCart, 50); 
        }
    };

    // ФУНКЦИЯ: Обновление значка корзины в навигации
    function updateCartNav() {
        const user = loadUserData();
        const cartCountElement = document.getElementById('cart-nav-count');
        if (cartCountElement) {
            cartCountElement.innerText = user.cartCount;
            cartCountElement.style.display = user.cartCount > 0 ? 'block' : 'none';
        }
    }
    updateCartNav();

    // ФУНКЦИЯ: Обновление содержимого выдвижной мини-корзины
    function updateMiniCart() {
        const user = loadUserData();
        const list = document.getElementById('mini-cart-items-list');
        const totalElement = document.getElementById('mini-cart-total');
        
        if (!list || !totalElement) return; 

        totalElement.innerText = `${user.cartTotal.toLocaleString()} ₸`;

        if (user.cartItems.length === 0) {
            list.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">Ваша корзина пуста.</p>';
            const footer = document.querySelector('.mini-cart-footer');
            if(footer) footer.style.display = 'none';
            return;
        }
        const footer = document.querySelector('.mini-cart-footer');
        if(footer) footer.style.display = 'block';

        list.innerHTML = user.cartItems.map(item => `
            <div class="mini-cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div style="flex: 1;">
                    <div style="font-weight: bold; font-size: 0.9rem;">${item.name}</div>
                    <div style="font-size: 0.8rem; color: #888;">${item.quantity} шт.</div>
                </div>
                <div style="font-weight: bold; color: var(--accent-color);">${(item.price * item.quantity).toLocaleString()} ₸</div>
            </div>
        `).join('');
    }

    // ФУНКЦИЯ: Переключение видимости выдвижной мини-корзины
    window.toggleMiniCart = function() {
        const miniCart = document.getElementById('mini-cart');
        if (miniCart) {
            updateMiniCart(); 
            miniCart.classList.toggle('active');
        }
    };
    
    // Логика смены темы 
    const themeBtn = document.getElementById('theme-btn');
    const body = document.body;
    
    function applyTheme(theme) {
        body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        if (themeBtn) themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    const currentTheme = localStorage.getItem('theme') || 'light';
    applyTheme(currentTheme);

    if(themeBtn) {
        themeBtn.addEventListener('click', () => {
            const newTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    // 3D Tilt эффект (для каталога и других карточек)
    document.querySelectorAll('.card-3d').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const xRotation = (y - 0.5) * 10;
            const yRotation = (x - 0.5) * -10;
            card.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.01)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });


    // === 4. ЛОГИКА ОПЛАТЫ (payment.html) ===
    const paymentForm = document.getElementById('payment-card-form');
    if (paymentForm) {
        const user = loadUserData();
        
        // Функция для рендеринга списка товаров в корзине на странице оплаты
        function renderCartItems() {
            const cartList = document.getElementById('cart-items-list');
            const amountText = `${user.cartTotal.toLocaleString()} ₸`;
            
            document.querySelectorAll('.pay-amount').forEach(el => el.innerText = amountText);
            document.getElementById('summary-subtotal').innerText = amountText;
            document.getElementById('summary-count').innerText = user.cartCount;

            if (user.cartItems.length === 0) {
                cartList.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">Корзина пуста. <a href="catalog.html" style="color:var(--accent-color)">Перейти в каталог</a></p>';
                const buyBlock = document.getElementById('buy-buttons-block');
                if (buyBlock) buyBlock.style.display = 'none'; 
                return;
            }
            const buyBlock = document.getElementById('buy-buttons-block');
            if (buyBlock) buyBlock.style.display = 'block';

            cartList.innerHTML = user.cartItems.map(item => `
                <div style="display: flex; gap: 15px; margin-bottom: 15px; border-bottom: 1px dashed var(--border-color); padding-bottom: 10px;">
                    <img src="${item.img}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 6px;">
                    <div style="flex: 1;">
                        <div style="font-weight: bold; font-size: 0.95rem;">${item.name}</div>
                        <div style="font-size: 0.8rem; color: #888;">${item.price.toLocaleString()} ₸ x ${item.quantity}</div>
                    </div>
                    <div style="font-weight: bold; color: var(--accent-color);">${(item.price * item.quantity).toLocaleString()} ₸}</div>
                </div>
            `).join('');
        }
        
        if (window.location.pathname.includes('payment.html')) {
             renderCartItems();
        }


        // Функционал переключения табов (для Kaspi QR)
        window.switchPayment = function(type) {
            const cardForm = document.getElementById('payment-card-form');
            const kaspiBlock = document.getElementById('payment-kaspi-block');
            const cardBtn = document.querySelector('.auth-tabs .tab-btn:nth-child(1)');
            const kaspiBtn = document.querySelector('.auth-tabs .tab-btn:nth-child(2)');

            if (cardForm && kaspiBlock && cardBtn && kaspiBtn) {
                if (type === 'card') {
                    cardForm.style.display = 'block';
                    kaspiBlock.style.display = 'none';
                    cardBtn.classList.add('active');
                    kaspiBtn.classList.remove('active');
                } else { // kaspi
                    cardForm.style.display = 'none';
                    kaspiBlock.style.display = 'block';
                    cardBtn.classList.remove('active');
                    kaspiBtn.classList.add('active');
                }
            }
        };
        
        // **КЛЮЧЕВАЯ ФУНКЦИЯ** Общая обработка оплаты
        function processPayment(user) {
            if (user.cartTotal === 0) { alert('Ваша корзина пуста!'); return; }
            
            const activeMethod = document.querySelector('.auth-tabs .tab-btn.active')?.innerText || '';
            let activeBtn;
            if (activeMethod.includes('Карта')) {
                activeBtn = paymentForm.querySelector('button[type="submit"]');
            } else {
                activeBtn = document.querySelector('#payment-kaspi-block button');
            }
            
            if (activeMethod.includes('Карта')) {
                const requiredInputs = paymentForm.querySelectorAll('input[required]');
                let allValid = true;
                requiredInputs.forEach(input => {
                    if (!input.value.trim()) {
                        allValid = false;
                        input.style.borderColor = 'red';
                    } else {
                        input.style.borderColor = 'var(--border-color)';
                    }
                });
                if (!allValid) {
                    alert('Пожалуйста, заполните все поля банковской карты.');
                    return;
                }
            }

            if (activeBtn) {
                const originalContent = activeBtn.innerHTML; 
                activeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Обработка...';
                activeBtn.disabled = true;

                setTimeout(() => {
                    // Очистка корзины после успешной оплаты
                    user.cartTotal = 0; 
                    user.cartCount = 0; 
                    user.cartItems = [];
                    saveUserData(user); 
                    updateCartNav();
                    updateMiniCart(); 
                    
                    document.getElementById('success-modal').style.display = 'flex';
                    
                    activeBtn.disabled = false; 
                    activeBtn.innerHTML = originalContent; 
                }, 2000);
            }
        }

        // 1. Обработчик для формы карты (работает на submit)
        paymentForm.addEventListener('submit', (e) => { 
            e.preventDefault(); 
            processPayment(user); 
        });
        
        // 2. Глобальная функция для кнопки Kaspi "Я оплатил" (работает на onclick)
        window.simulateKaspiPay = function() { 
            processPayment(user); 
        };
        
        // Кнопка Очистить корзину (добавляем сюда, так как она используется на payment.html)
        window.clearCart = function() {
            let user = loadUserData();
            user.cartItems = [];
            user.cartCount = 0;
            user.cartTotal = 0;
            saveUserData(user);
            updateCartNav();
            updateMiniCart(); 
            
            if (document.getElementById('payment-card-form')) {
                renderCartItems(); 
            }

            alert('Корзина полностью очищена.');
        };
        
        // Инициализация при загрузке
        window.switchPayment?.('card'); 
    }
    
    // === 5. ЛОГИКА ПРОФИЛЯ (profile.html) ===
    if (document.getElementById('profile-form')) {
        const user = loadUserData();
        document.getElementById('profile-name').innerText = user.name;
        document.getElementById('profile-city').innerText = user.city;
        document.getElementById('input-name').value = user.name;
        document.getElementById('input-city').value = user.city;
        document.getElementById('input-phone').value = user.phone;
        document.getElementById('input-address').value = user.address;
        document.getElementById('cart-count').innerText = user.cartCount;
        document.getElementById('cart-total').innerText = `${user.cartTotal.toLocaleString()} ₸`;
        
        const themeSelect = document.getElementById('theme-select');
        if (themeSelect) {
            themeSelect.value = localStorage.getItem('theme') || 'light';
            themeSelect.addEventListener('change', (e) => applyTheme(e.target.value));
        }

        document.getElementById('profile-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newUserData = {
                ...user,
                name: document.getElementById('input-name').value,
                city: document.getElementById('input-city').value,
                phone: document.getElementById('input-phone').value,
                address: document.getElementById('input-address').value,
            };
            saveUserData(newUserData);
            alert('Данные профиля обновлены!');
            window.location.reload(); 
        });
        document.getElementById('logout-btn').addEventListener('click', () => { window.location.href = 'auth.html'; });
    }
    
    // === 6. ЛОГИКА АВТОРИЗАЦИИ (auth.html) ===
    window.switchTab = function(type) {
        document.getElementById('form-email').style.display = type === 'email' ? 'block' : 'none';
        document.getElementById('form-phone').style.display = type === 'phone' ? 'block' : 'none';
        document.querySelector('.auth-tabs .tab-btn:nth-child(1)').classList.toggle('active', type === 'email');
        document.querySelector('.auth-tabs .tab-btn:nth-child(2)').classList.toggle('active', type === 'phone');
    };
    window.socialAuth = function(provider) { alert(`Авторизация через ${provider} не реализована в прототипе.`); };
    window.handleLogin = (e) => { e.preventDefault(); window.location.href = 'profile.html'; };
    window.handlePhoneLogin = function(e) { e.preventDefault(); alert("Код отправлен. Введите его для входа."); window.location.href = 'profile.html'; };

});