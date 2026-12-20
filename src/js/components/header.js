class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="hidden md:flex justify-between items-center px-4 sm:px-8 lg:px-16 xl:px-48 py-2 text-sm font-light text-muted border-b border-line bg-surface">
        <p>Need any help? Call us <a href="tel:112233344455" class="hover:text-primary transition">112233344455</a></p>
        <p>Summer sale discount off 60% off! <a href="shop.html" class="underline text-ink hover:text-primary transition">Shop Now</a></p>
        <p>2-3 business days delivery &amp; free returns</p>
      </div>
      <header class="relative flex flex-wrap justify-between items-center px-4 sm:px-8 lg:px-16 xl:px-48 py-6 text-[18px] font-extralight bg-soft border-b border-line/60">
        <div class="headerlogo text-center">
          <a href="index.html">
            <img src="public/assets/icons/main-logo.png" alt="ShopLite" />
          </a>
        </div>

        <button
          type="button"
          id="mobileMenuBtn"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          class="lg:hidden p-2 text-ink hover:text-primary transition"
        >
          <svg class="w-7 h-7"><use href="#navbar-icon"></use></svg>
        </button>

        <nav id="mainNav" class="hidden lg:block w-full lg:w-auto order-4 lg:order-none mt-4 lg:mt-0">
          <ul class="flex flex-col lg:flex-row gap-2 lg:gap-5 justify-evenly items-start lg:items-center">
            <li><a class="font-body px-3 py-2 block hover:text-primary transition duration-300 ease-in-out" href="index.html">HOME</a></li>
            <li><a class="font-body px-3 py-2 block hover:text-primary transition duration-300 ease-in-out" href="about.html">ABOUT</a></li>
            <li><a class="font-body px-3 py-2 block hover:text-primary transition duration-300 ease-in-out" href="shop.html">SHOP</a></li>
            <li><a class="font-body px-3 py-2 block hover:text-primary transition duration-300 ease-in-out" href="blogs.html">BLOGS</a></li>
            <li class="relative" id="pagesDropdownWrap">
              <button
                type="button"
                id="pagesDropdownBtn"
                aria-expanded="false"
                aria-haspopup="true"
                class="font-body px-3 py-2 flex items-center gap-1 hover:text-primary transition duration-300 ease-in-out"
              >
                <span>PAGES</span>
                <svg class="w-3.5 h-3.5 rotate-90"><use href="#alt-arrow-right-outline"></use></svg>
              </button>
              <ul
                id="pagesDropdownMenu"
                class="hidden lg:absolute left-0 top-full mt-2 w-52 z-50 rounded-lg border border-line bg-surface p-2 shadow-lg flex-col gap-1 text-base"
              >
                <li><a class="block px-3 py-2 rounded hover:bg-soft hover:text-primary transition" href="about.html">About</a></li>
                <li><a class="block px-3 py-2 rounded hover:bg-soft hover:text-primary transition" href="shop.html">Shop</a></li>
                <li><a class="block px-3 py-2 rounded hover:bg-soft hover:text-primary transition" href="product.html">Single Product</a></li>
                <li><a class="block px-3 py-2 rounded hover:bg-soft hover:text-primary transition" href="cart.html">Cart &amp; Checkout</a></li>
                <li><a class="block px-3 py-2 rounded hover:bg-soft hover:text-primary transition" href="blogs.html">Blogs</a></li>
                <li><a class="block px-3 py-2 rounded hover:bg-soft hover:text-primary transition" href="single-post.html">Single Post</a></li>
                <li><a class="block px-3 py-2 rounded hover:bg-soft hover:text-primary transition" href="contact.html">Contact</a></li>
              </ul>
            </li>
            <li><a class="font-body px-3 py-2 block hover:text-primary transition duration-300 ease-in-out" href="contact.html">CONTACT</a></li>
          </ul>
        </nav>

        <div class="headerIcons">
          <ul class="flex gap-4 sm:gap-5 justify-evenly items-center">
            <li>
              <button type="button" id="searchBtnIcone" aria-label="Search products" class="hover:text-primary transition">
                <svg class="search h-6 w-6 sm:h-7 sm:w-7">
                  <use xlink:href="#search"></use>
                </svg>
              </button>
            </li>
            <li>
              <button type="button" id="userBtn" aria-label="User account" class="hover:text-primary transition flex items-center gap-1">
                <svg class="user h-6 w-6 sm:h-7 sm:w-7">
                  <use xlink:href="#user"></use>
                </svg>
                <span id="headerUserLabel" class="hidden xl:inline text-sm font-normal"></span>
              </button>
            </li>
            <li class="relative">
              <button type="button" id="wishlistBtn" aria-label="Wishlist" class="relative hover:text-primary transition flex items-center gap-1">
                <svg class="wishlist h-6 w-6 sm:h-7 sm:w-7">
                  <use xlink:href="#heart"></use>
                </svg>
                <span id="headerWishlistBadge" class="text-xs font-normal text-primary hidden"></span>
              </button>

              <!-- Wishlist dropdown -->
              <div id="wishlitsTab" class="z-50 absolute top-full right-0 mt-3 w-80 sm:w-96 border border-line rounded-lg bg-soft p-4 hidden flex-col justify-center items-center gap-3 shadow-xl">
                <div class="w-full flex justify-between items-center">
                  <p class="uppercase text-primary text-xl font-normal">YOUR WISHLIST</p>
                  <span id="wishlistModalCount" class="px-3 text-sm py-0.5 rounded-2xl font-bold bg-primary text-on-primary">0</span>
                </div>
                <div id="wishlistModalItems" class="border border-line rounded-lg flex flex-col w-full bg-surface max-h-72 overflow-y-auto"></div>
                <div class="w-full flex flex-col justify-evenly items-center gap-2">
                  <button type="button" id="wishlistAddAllBtn" class="text-surface bg-ink hover:bg-primary transition w-full rounded-full py-3 text-base font-light">ADD ALL TO CART</button>
                  <a href="cart.html" class="text-center text-on-primary bg-primary hover:opacity-90 transition w-full rounded-full py-3 text-base font-light">VIEW CART</a>
                </div>
              </div>
            </li>
            <li class="relative">
              <button type="button" id="cartBtn" aria-label="Shopping cart" class="hover:text-primary transition flex items-center gap-1">
                <svg class="cart h-6 w-6 sm:h-7 sm:w-7">
                  <use xlink:href="#cart"></use>
                </svg>
                <span id="headerCartCount" class="text-sm font-normal">(00)</span>
              </button>

              <!-- Cart dropdown -->
              <div id="cartTab" class="z-50 absolute top-full right-0 mt-3 w-80 sm:w-96 border border-line rounded-lg bg-soft p-4 hidden flex-col justify-center items-center gap-3 shadow-xl">
                <div class="w-full flex justify-between items-center">
                  <p class="uppercase text-primary text-xl font-normal">YOUR CART</p>
                  <span id="cartModalCount" class="px-3 text-sm py-0.5 rounded-2xl font-bold bg-primary text-on-primary">0</span>
                </div>
                <div class="border border-line rounded-lg flex flex-col w-full bg-surface">
                  <div id="cartModalItems" class="max-h-72 overflow-y-auto divide-y divide-line"></div>
                  <div class="flex justify-between items-center p-3 text-base border-t border-line font-normal">
                    <p>TOTAL (USD)</p>
                    <p id="cartModalTotal" class="text-primary font-semibold">$0</p>
                  </div>
                </div>
                <div class="w-full flex flex-col justify-evenly items-center gap-2">
                  <a href="cart.html" class="text-center text-on-primary w-full bg-primary hover:opacity-90 transition rounded-full py-3 text-base font-light">VIEW CART</a>
                  <a href="cart.html#checkout" class="text-center text-surface bg-ink hover:bg-primary transition w-full rounded-full py-3 text-base font-light">GO TO CHECKOUT</a>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </header>

      <!-- Search modal -->
      <div id="searchTab" class="fixed inset-0 z-50 w-full h-screen hidden flex-col items-center justify-center gap-7 bg-surface/98 px-4">
        <button type="button" id="closeSearchBtn" aria-label="Close search" class="absolute top-6 right-6 p-2 text-ink hover:text-primary transition">
          <svg class="w-7 h-7"><use href="#close"></use></svg>
        </button>
        <form id="headerSearchForm" action="shop.html" method="GET" class="w-full max-w-3xl bg-soft rounded-full p-3 relative flex justify-center items-center border border-line">
          <label for="search" class="sr-only">Search products</label>
          <input
            type="text"
            id="search"
            name="search"
            placeholder="Type and press enter"
            autocorrect="off"
            autocapitalize="none"
            spellcheck="false"
            class="w-full h-full ps-5 pe-14 rounded-full font-normal text-xl sm:text-2xl outline-none border-none bg-transparent focus:placeholder-transparent"
          />
          <button type="submit" id="searchBtn" aria-label="Submit search" class="absolute right-5 top-1/2 -translate-y-1/2 hover:text-primary transition">
            <svg class="search h-7 w-7">
              <use xlink:href="#search"></use>
            </svg>
          </button>
        </form>

        <span class="text-sm font-normal tracking-widest text-muted">BROWSE CATEGORIES</span>
        <div class="w-full max-w-4xl flex flex-wrap items-center justify-center gap-x-4 gap-y-4 text-center">
          <a class="text-2xl sm:text-4xl hover:text-primary transition" href="shop.html?category=smartphones">Phones</a>
          <span class="text-muted">/</span>
          <a class="text-2xl sm:text-4xl hover:text-primary transition" href="shop.html?category=laptops">Laptops</a>
          <span class="text-muted">/</span>
          <a class="text-2xl sm:text-4xl hover:text-primary transition" href="shop.html?category=tablets">Tablets</a>
          <span class="text-muted">/</span>
          <a class="text-2xl sm:text-4xl hover:text-primary transition" href="shop.html?category=mobile-accessories">Accessories</a>
        </div>
      </div>

      <!-- User modal -->
      <div id="userModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/50 p-4">
        <div class="sign w-full max-w-lg mx-auto bg-surface px-6 py-7 border border-line rounded-xl flex flex-col justify-center gap-5 shadow-2xl">
          <div class="exix w-full flex justify-between items-center">
            <span id="userStatusText" class="text-sm text-muted"></span>
            <button type="button" id="closeBtn" aria-label="Close" class="hover:text-primary transition">
              <svg class="w-6 h-6"><use href="#close"></use></svg>
            </button>
          </div>

          <div id="loggedInPanel" class="hidden flex-col items-center gap-4 py-4 text-center">
            <p class="text-2xl font-normal">Welcome, <span id="loggedInName" class="text-primary"></span></p>
            <p id="loggedInEmail" class="text-sm text-muted"></p>
            <button type="button" id="logoutBtn" class="bg-ink hover:bg-primary transition text-surface rounded-full px-8 py-3 text-base">LOG OUT</button>
          </div>

          <div id="authFormsWrap" class="flex flex-col gap-5">
            <div class="signInRegister w-full border-b border-line flex justify-center gap-8 pb-2">
              <button type="button" id="signUpTab" class="pb-1 transition">SIGN UP</button>
              <button type="button" id="loginTab" class="pb-1 transition">LOGIN</button>
            </div>

            <form id="signUpForm" action="#" class="w-full flex flex-col gap-4">
              <div class="flex flex-col justify-center items-start w-full gap-1.5">
                <label for="username1" class="text-base">Username <span class="text-primary">*</span></label>
                <input type="text" id="username1" name="username" required autocomplete="username" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="Your Username" class="border border-line py-2.5 px-4 rounded-lg w-full text-base" />
              </div>
              <div class="flex flex-col justify-center items-start w-full gap-1.5">
                <label for="email" class="text-base">Email <span class="text-primary">*</span></label>
                <input type="email" id="email" name="email" required autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="Your Email address" class="border border-line py-2.5 px-4 rounded-lg w-full text-base" />
              </div>
              <div class="flex flex-col justify-center items-start w-full gap-1.5">
                <label for="password1" class="text-base">Password <span class="text-primary">*</span></label>
                <input type="password" id="password1" name="password" required minlength="6" autocomplete="new-password" placeholder="Password (min 6 chars)" class="border border-line py-2.5 px-4 rounded-lg w-full text-base" />
              </div>
              <div class="flex flex-col justify-center items-start w-full gap-1.5">
                <label for="password2" class="text-base">Confirm password <span class="text-primary">*</span></label>
                <input type="password" id="password2" name="confirmPassword" required minlength="6" autocomplete="new-password" placeholder="Confirm password" class="border border-line py-2.5 px-4 rounded-lg w-full text-base" />
              </div>
              <p id="signUpError" class="hidden text-sm text-red-600" role="alert"></p>
              <div class="flex items-center w-full gap-2 text-base">
                <input type="checkbox" id="remember" class="accent-primary" />
                <label for="remember">Remember me later</label>
              </div>
              <button type="submit" class="bg-ink hover:bg-primary transition w-full rounded-full text-surface p-3 text-base cursor-pointer">SIGN UP</button>
            </form>

            <form id="loginForm" action="#" class="hidden w-full flex-col gap-4">
              <div class="flex flex-col justify-center items-start w-full gap-1.5">
                <label for="username" class="text-base">Username or email address <span class="text-primary">*</span></label>
                <input type="text" id="username" name="username" required autocomplete="username" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="Your Username" class="border border-line py-2.5 px-4 rounded-lg w-full text-base" />
              </div>
              <div class="flex flex-col justify-center items-start w-full gap-1.5">
                <label for="password" class="text-base">Password <span class="text-primary">*</span></label>
                <input type="password" id="password" name="password" required autocomplete="current-password" placeholder="Password" class="border border-line py-2.5 px-4 rounded-lg w-full text-base" />
              </div>
              <button type="submit" class="bg-ink hover:bg-primary transition w-full rounded-full text-surface p-3 text-base cursor-pointer">LOG IN</button>
            </form>
          </div>
        </div>
      </div>
    `;

    this.initInteractions();
    this.syncStoreUI();
  }

  initInteractions() {
    const mobileMenuBtn = this.querySelector("#mobileMenuBtn");
    const mainNav = this.querySelector("#mainNav");
    const pagesDropdownWrap = this.querySelector("#pagesDropdownWrap");
    const pagesDropdownBtn = this.querySelector("#pagesDropdownBtn");
    const pagesDropdownMenu = this.querySelector("#pagesDropdownMenu");

    const userBtn = this.querySelector("#userBtn");
    const userModal = this.querySelector("#userModal");
    const closeBtn = this.querySelector("#closeBtn");
    const signUpTab = this.querySelector("#signUpTab");
    const loginTab = this.querySelector("#loginTab");
    const signUpForm = this.querySelector("#signUpForm");
    const loginForm = this.querySelector("#loginForm");
    const signUpError = this.querySelector("#signUpError");
    const logoutBtn = this.querySelector("#logoutBtn");

    const wishlitsTab = this.querySelector("#wishlitsTab");
    const wishlistBtn = this.querySelector("#wishlistBtn");
    const wishlistAddAllBtn = this.querySelector("#wishlistAddAllBtn");
    const cartBtn = this.querySelector("#cartBtn");
    const cartTab = this.querySelector("#cartTab");
    const searchBtnIcone = this.querySelector("#searchBtnIcone");
    const searchTab = this.querySelector("#searchTab");
    const closeSearchBtn = this.querySelector("#closeSearchBtn");
    const headerSearchForm = this.querySelector("#headerSearchForm");

    const openModal = (el) => {
      el.classList.add("flex");
      el.classList.remove("hidden");
    };

    const closeModal = (el) => {
      el.classList.remove("flex");
      el.classList.add("hidden");
    };

    const activateAuthTab = (tab, btn, otherTab, otherBtn) => {
      tab.classList.add("flex");
      tab.classList.remove("hidden");
      btn.classList.add("underline", "text-primary");
      otherTab.classList.remove("flex");
      otherTab.classList.add("hidden");
      otherBtn.classList.remove("underline", "text-primary");
    };

    mobileMenuBtn?.addEventListener("click", () => {
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("hidden");
    });

    pagesDropdownBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const isHidden = pagesDropdownMenu.classList.contains("hidden");
      pagesDropdownMenu.classList.toggle("hidden", !isHidden);
      pagesDropdownMenu.classList.toggle("flex", isHidden);
      pagesDropdownBtn.setAttribute("aria-expanded", String(isHidden));
    });

    wishlistBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeModal(cartTab);
      if (wishlitsTab.classList.contains("hidden")) {
        openModal(wishlitsTab);
      } else {
        closeModal(wishlitsTab);
      }
    });

    cartBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeModal(wishlitsTab);
      if (cartTab.classList.contains("hidden")) {
        openModal(cartTab);
      } else {
        closeModal(cartTab);
      }
    });

    wishlistAddAllBtn.addEventListener("click", () => {
      window.ShopLiteStore?.moveAllWishlistToCart();
    });

    userBtn.addEventListener("click", () => {
      openModal(userModal);
      activateAuthTab(signUpForm, signUpTab, loginForm, loginTab);
    });

    closeBtn.addEventListener("click", () => closeModal(userModal));
    userModal.addEventListener("click", (e) => {
      if (e.target === userModal) closeModal(userModal);
    });

    signUpTab.addEventListener("click", () => {
      activateAuthTab(signUpForm, signUpTab, loginForm, loginTab);
    });

    loginTab.addEventListener("click", () => {
      activateAuthTab(loginForm, loginTab, signUpForm, signUpTab);
    });

    signUpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = this.querySelector("#username1").value.trim();
      const email = this.querySelector("#email").value.trim();
      const pass1 = this.querySelector("#password1").value;
      const pass2 = this.querySelector("#password2").value;

      if (pass1 !== pass2) {
        signUpError.textContent = "Passwords do not match.";
        signUpError.classList.remove("hidden");
        return;
      }

      signUpError.classList.add("hidden");
      window.ShopLiteStore?.saveUser({ username, email });
      window.ShopLiteStore?.showToast(`Signed in as ${username}`);
      closeModal(userModal);
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = this.querySelector("#username").value.trim();
      window.ShopLiteStore?.saveUser({ username, email: "" });
      window.ShopLiteStore?.showToast(`Welcome back, ${username}`);
      closeModal(userModal);
    });

    logoutBtn?.addEventListener("click", () => {
      window.ShopLiteStore?.logoutUser();
      window.ShopLiteStore?.showToast("Logged out");
      closeModal(userModal);
    });

    searchBtnIcone.addEventListener("click", () => {
      openModal(searchTab);
      this.querySelector("#search")?.focus();
    });

    closeSearchBtn?.addEventListener("click", () => closeModal(searchTab));
    searchTab.addEventListener("click", (e) => {
      if (e.target === searchTab) closeModal(searchTab);
    });

    headerSearchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = this.querySelector("#search")?.value.trim() || "";
      window.location.href = q
        ? `shop.html?search=${encodeURIComponent(q)}`
        : "shop.html";
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(wishlitsTab);
        closeModal(cartTab);
        closeModal(userModal);
        closeModal(searchTab);
        pagesDropdownMenu.classList.add("hidden");
        pagesDropdownMenu.classList.remove("flex");
      }
    });

    document.addEventListener("click", (e) => {
      if (!wishlitsTab.contains(e.target) && !wishlistBtn.contains(e.target)) {
        closeModal(wishlitsTab);
      }
      if (!cartTab.contains(e.target) && !cartBtn.contains(e.target)) {
        closeModal(cartTab);
      }
      if (pagesDropdownWrap && !pagesDropdownWrap.contains(e.target)) {
        pagesDropdownMenu.classList.add("hidden");
        pagesDropdownMenu.classList.remove("flex");
        pagesDropdownBtn?.setAttribute("aria-expanded", "false");
      }
    });

    window.addEventListener("shoplite:store-updated", () => this.syncStoreUI());
  }

  syncStoreUI() {
    const store = window.ShopLiteStore;
    if (!store) return;

    const cart = store.getCart();
    const cartCount = store.getCartCount();
    const cartTotal = store.getCartTotal();
    const wishlist = store.getWishlist();
    const user = store.getUser();

    const headerCartCount = this.querySelector("#headerCartCount");
    const cartModalCount = this.querySelector("#cartModalCount");
    const cartModalItems = this.querySelector("#cartModalItems");
    const cartModalTotal = this.querySelector("#cartModalTotal");

    if (headerCartCount) {
      headerCartCount.textContent = `(${String(cartCount).padStart(2, "0")})`;
    }
    if (cartModalCount) {
      cartModalCount.textContent = String(cartCount);
    }
    if (cartModalTotal) {
      cartModalTotal.textContent = store.formatPrice(cartTotal);
    }

    if (cartModalItems) {
      if (cart.length === 0) {
        cartModalItems.innerHTML = `<p class="p-4 text-center text-sm text-muted">Your cart is empty.</p>`;
      } else {
        cartModalItems.innerHTML = cart
          .map(
            (item) => `
            <div class="px-3 py-2.5 flex justify-between items-center gap-2 text-sm">
              <div class="flex items-center gap-2.5 min-w-0">
                <img src="${store.escapeHtml(item.thumbnail)}" alt="${store.escapeHtml(item.title)}" class="w-11 h-11 object-contain rounded border border-line bg-soft shrink-0" />
                <div class="min-w-0">
                  <a href="product.html?id=${item.id}" class="font-normal hover:text-primary transition block truncate">${store.escapeHtml(item.title)}</a>
                  <p class="text-xs text-muted">Qty: ${item.quantity} &times; ${store.formatPrice(item.price)}</p>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="text-primary font-normal">${store.formatPrice(item.price * item.quantity)}</span>
                <button type="button" data-remove-cart="${item.id}" aria-label="Remove ${store.escapeHtml(item.title)}" class="text-muted hover:text-red-600 transition text-base px-1">&times;</button>
              </div>
            </div>
          `,
          )
          .join("");

        cartModalItems.querySelectorAll("[data-remove-cart]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            store.removeFromCart(btn.dataset.removeCart);
          });
        });
      }
    }

    const headerWishlistBadge = this.querySelector("#headerWishlistBadge");
    const wishlistModalCount = this.querySelector("#wishlistModalCount");
    const wishlistModalItems = this.querySelector("#wishlistModalItems");

    if (headerWishlistBadge) {
      headerWishlistBadge.textContent = `(${wishlist.length})`;
      headerWishlistBadge.classList.toggle("hidden", wishlist.length === 0);
    }
    if (wishlistModalCount) {
      wishlistModalCount.textContent = String(wishlist.length);
    }

    if (wishlistModalItems) {
      if (wishlist.length === 0) {
        wishlistModalItems.innerHTML = `<p class="p-4 text-center text-sm text-muted">Your wishlist is empty.</p>`;
      } else {
        wishlistModalItems.innerHTML = wishlist
          .map(
            (item) => `
            <div class="border-b last:border-b-0 px-3 py-2.5 border-line flex justify-between items-center gap-2 text-sm">
              <div class="flex items-center gap-2.5 min-w-0">
                <img src="${store.escapeHtml(item.thumbnail)}" alt="${store.escapeHtml(item.title)}" class="w-11 h-11 object-contain rounded border border-line bg-soft shrink-0" />
                <div class="min-w-0">
                  <a href="product.html?id=${item.id}" class="font-normal hover:text-primary transition block truncate">${store.escapeHtml(item.title)}</a>
                  <button type="button" data-wishlist-to-cart="${item.id}" class="text-xs font-normal text-primary hover:underline">Add To Cart</button>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="text-primary">${store.formatPrice(item.price)}</span>
                <button type="button" data-remove-wishlist="${item.id}" aria-label="Remove from wishlist" class="text-muted hover:text-red-600 transition text-base px-1">&times;</button>
              </div>
            </div>
          `,
          )
          .join("");

        wishlistModalItems
          .querySelectorAll("[data-wishlist-to-cart]")
          .forEach((btn) => {
            btn.addEventListener("click", (e) => {
              e.stopPropagation();
              const item = wishlist.find(
                (x) => x.id === Number(btn.dataset.wishlistToCart),
              );
              if (item) store.addToCart(item, 1);
            });
          });

        wishlistModalItems
          .querySelectorAll("[data-remove-wishlist]")
          .forEach((btn) => {
            btn.addEventListener("click", (e) => {
              e.stopPropagation();
              store.removeFromWishlist(btn.dataset.removeWishlist);
            });
          });
      }
    }

    const headerUserLabel = this.querySelector("#headerUserLabel");
    const loggedInPanel = this.querySelector("#loggedInPanel");
    const authFormsWrap = this.querySelector("#authFormsWrap");
    const loggedInName = this.querySelector("#loggedInName");
    const loggedInEmail = this.querySelector("#loggedInEmail");

    if (user && user.username) {
      if (headerUserLabel) {
        headerUserLabel.textContent = user.username;
      }
      loggedInPanel?.classList.remove("hidden");
      loggedInPanel?.classList.add("flex");
      authFormsWrap?.classList.add("hidden");
      if (loggedInName) loggedInName.textContent = user.username;
      if (loggedInEmail) loggedInEmail.textContent = user.email || "";
    } else {
      if (headerUserLabel) headerUserLabel.textContent = "";
      loggedInPanel?.classList.add("hidden");
      loggedInPanel?.classList.remove("flex");
      authFormsWrap?.classList.remove("hidden");
    }
  }
}
customElements.define("site-header", SiteHeader);
