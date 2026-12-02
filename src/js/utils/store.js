(() => {
  const TECH_CATEGORIES = [
    "mobile-accessories",
    "laptops",
    "smartphones",
    "tablets",
  ];

  const CACHE_KEY = "shopLiteProducts";
  const CART_KEY = "shopLiteCart";
  const WISHLIST_KEY = "shopLiteWishlist";
  const USER_KEY = "shopLiteUser";
  const REVIEWS_KEY = "shopLiteCustomReviews";

  const CATEGORY_LABELS = {
    smartphones: "Phones",
    "mobile-accessories": "Accessories",
    laptops: "Laptops",
    tablets: "Tablets",
  };

  const CATEGORY_URLS = TECH_CATEGORIES.map(
    (cat) => `https://dummyjson.com/products/category/${cat}`,
  );

  const readJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      localStorage.removeItem(key);
      return fallback;
    }
  };

  const writeJson = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error("Storage write error:", err);
    }
  };

  const emitUpdate = () => {
    window.dispatchEvent(new CustomEvent("shoplite:store-updated"));
  };

  let toastTimer = null;
  const showToast = (message, isError = false) => {
    let toast = document.getElementById("shopliteToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "shopliteToast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.className =
        "fixed bottom-6 right-6 z-50 px-5 py-3 rounded-full text-sm font-normal shadow-lg transition-all duration-300 opacity-0 translate-y-2 pointer-events-none";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove("bg-ink", "bg-red-600", "text-surface");
    toast.classList.add(isError ? "bg-red-600" : "bg-ink", "text-surface");
    toast.classList.remove("opacity-0", "translate-y-2");
    toast.classList.add("opacity-100", "translate-y-0");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("opacity-100", "translate-y-0");
      toast.classList.add("opacity-0", "translate-y-2");
    }, 2600);
  };

  const fetchCategoryResponses = async () => {
    const cached = readJson(CACHE_KEY, null);
    if (Array.isArray(cached) && cached.length > 0) {
      return cached;
    }

    const responses = await Promise.all(CATEGORY_URLS.map((url) => fetch(url)));
    const invalid = responses.find((res) => !res.ok);
    if (invalid) {
      throw new Error(`DummyJSON error: ${invalid.status}`);
    }
    const result = await Promise.all(responses.map((res) => res.json()));
    writeJson(CACHE_KEY, result);
    return result;
  };

  const getAllProducts = async () => {
    const result = await fetchCategoryResponses();
    return result.flatMap((entry) => entry.products ?? []);
  };

  const getProductById = async (id) => {
    const numericId = Number(id);
    if (!Number.isFinite(numericId) || numericId <= 0) {
      throw new Error("Invalid product ID");
    }
    const res = await fetch(`https://dummyjson.com/products/${numericId}`);
    if (!res.ok) {
      throw new Error(`Product not found (${res.status})`);
    }
    return res.json();
  };

  const formatPrice = (value) => {
    const num = Number(value) || 0;
    return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
  };

  const getOriginalPrice = (price, discountPercentage) => {
    const p = Number(price) || 0;
    const d = Number(discountPercentage) || 0;
    if (d <= 0 || d >= 100) return null;
    return p / (1 - d / 100);
  };

  const renderStars = (rating, sizeClass = "w-4 h-4") => {
    const score = Math.max(0, Math.min(5, Number(rating) || 0));
    let html = `<div class="flex items-center gap-0.5 text-primary" aria-label="Rated ${score.toFixed(1)} out of 5">`;
    for (let i = 1; i <= 5; i += 1) {
      if (score >= i - 0.25) {
        html += `<svg class="${sizeClass} fill-primary"><use href="#star-fill"></use></svg>`;
      } else if (score >= i - 0.75) {
        html += `<svg class="${sizeClass} fill-primary"><use href="#star-half"></use></svg>`;
      } else {
        html += `<svg class="${sizeClass} fill-primary"><use href="#star-empty"></use></svg>`;
      }
    }
    html += "</div>";
    return html;
  };

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // ---------------- Cart ----------------
  const getCart = () => readJson(CART_KEY, []);

  const addToCart = (product, quantity = 1) => {
    if (!product || !product.id) return;
    const cart = getCart();
    const qty = Math.max(1, Number(quantity) || 1);
    const maxStock = Number(product.stock) > 0 ? Number(product.stock) : 99;
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity = Math.min(maxStock, existing.quantity + qty);
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: Number(product.price) || 0,
        thumbnail: product.thumbnail,
        brand: product.brand || "",
        stock: maxStock,
        quantity: Math.min(maxStock, qty),
      });
    }

    writeJson(CART_KEY, cart);
    emitUpdate();
    showToast(`${product.title} added to cart`);
  };

  const updateCartQuantity = (productId, quantity) => {
    const cart = getCart();
    const idx = cart.findIndex((item) => item.id === Number(productId));
    if (idx === -1) return;

    const nextQty = Number(quantity) || 0;
    if (nextQty <= 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].quantity = Math.min(cart[idx].stock || 99, nextQty);
    }
    writeJson(CART_KEY, cart);
    emitUpdate();
  };

  const removeFromCart = (productId) => {
    const cart = getCart().filter((item) => item.id !== Number(productId));
    writeJson(CART_KEY, cart);
    emitUpdate();
  };

  const clearCart = () => {
    writeJson(CART_KEY, []);
    emitUpdate();
  };

  const getCartCount = () =>
    getCart().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

  const getCartTotal = () =>
    getCart().reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
      0,
    );

  // ---------------- Wishlist ----------------
  const getWishlist = () => readJson(WISHLIST_KEY, []);

  const isInWishlist = (productId) =>
    getWishlist().some((item) => item.id === Number(productId));

  const toggleWishlist = (product) => {
    if (!product || !product.id) return false;
    const list = getWishlist();
    const exists = list.some((item) => item.id === product.id);
    let next;
    if (exists) {
      next = list.filter((item) => item.id !== product.id);
      showToast(`${product.title} removed from wishlist`);
    } else {
      next = [
        ...list,
        {
          id: product.id,
          title: product.title,
          price: Number(product.price) || 0,
          thumbnail: product.thumbnail,
          brand: product.brand || "",
          stock: Number(product.stock) || 99,
        },
      ];
      showToast(`${product.title} added to wishlist`);
    }
    writeJson(WISHLIST_KEY, next);
    emitUpdate();
    return !exists;
  };

  const removeFromWishlist = (productId) => {
    const next = getWishlist().filter((item) => item.id !== Number(productId));
    writeJson(WISHLIST_KEY, next);
    emitUpdate();
  };

  const moveAllWishlistToCart = () => {
    const list = getWishlist();
    if (list.length === 0) return;
    list.forEach((item) => addToCart(item, 1));
    showToast("All wishlist items added to cart");
  };

  // ---------------- Custom Reviews ----------------
  const getCustomReviews = (productId) => {
    const all = readJson(REVIEWS_KEY, {});
    return Array.isArray(all[String(productId)]) ? all[String(productId)] : [];
  };

  const addCustomReview = (productId, review) => {
    const all = readJson(REVIEWS_KEY, {});
    const key = String(productId);
    const list = Array.isArray(all[key]) ? all[key] : [];
    list.unshift(review);
    all[key] = list;
    writeJson(REVIEWS_KEY, all);
  };

  // ---------------- User ----------------
  const getUser = () => readJson(USER_KEY, null);
  const saveUser = (user) => {
    writeJson(USER_KEY, user);
    emitUpdate();
  };
  const logoutUser = () => {
    localStorage.removeItem(USER_KEY);
    emitUpdate();
  };

  window.ShopLiteStore = {
    TECH_CATEGORIES,
    CATEGORY_LABELS,
    fetchCategoryResponses,
    getAllProducts,
    getProductById,
    formatPrice,
    getOriginalPrice,
    renderStars,
    escapeHtml,
    showToast,
    getCart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    getCartCount,
    getCartTotal,
    getWishlist,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    moveAllWishlistToCart,
    getCustomReviews,
    addCustomReview,
    getUser,
    saveUser,
    logoutUser,
  };
})();
