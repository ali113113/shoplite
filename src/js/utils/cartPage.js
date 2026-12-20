(() => {
  const store = window.ShopLiteStore;
  if (!store) return;

  const container = document.getElementById("cartPageContainer");
  const subtotalEl = document.getElementById("cartPageSubtotal");
  const totalEl = document.getElementById("cartPageTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutStatus = document.getElementById("checkoutStatus");

  const renderCart = () => {
    const cart = store.getCart();
    const total = store.getCartTotal();

    subtotalEl.textContent = store.formatPrice(total);
    totalEl.textContent = store.formatPrice(total);

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="py-16 text-center space-y-4">
          <p class="text-xl text-muted">Your cart is currently empty.</p>
          <a href="shop.html" class="inline-block px-8 py-3 rounded-full bg-primary text-on-primary uppercase text-sm">Browse Shop</a>
        </div>
      `;
      return;
    }

    container.innerHTML = cart
      .map(
        (item) => `
        <div class="py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="flex items-center gap-4 w-full sm:w-2/5">
            <a href="product.html?id=${item.id}" class="w-20 h-20 border border-line rounded-lg bg-soft p-2 shrink-0 flex items-center justify-center">
              <img src="${store.escapeHtml(item.thumbnail)}" alt="${store.escapeHtml(item.title)}" class="max-h-full max-w-full object-contain" />
            </a>
            <div class="min-w-0">
              <a href="product.html?id=${item.id}" class="text-lg font-normal text-ink hover:text-primary transition block truncate">${store.escapeHtml(item.title)}</a>
              <p class="text-sm text-muted">${store.formatPrice(item.price)} each</p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <button type="button" data-qty-dec="${item.id}" aria-label="Decrease quantity" class="px-3 py-1 border border-line rounded hover:bg-soft cursor-pointer">&minus;</button>
            <span class="w-8 text-center font-normal">${item.quantity}</span>
            <button type="button" data-qty-inc="${item.id}" aria-label="Increase quantity" class="px-3 py-1 border border-line rounded hover:bg-soft cursor-pointer">+</button>
          </div>

          <div class="flex items-center gap-6">
            <span class="text-lg font-normal text-primary">${store.formatPrice(item.price * item.quantity)}</span>
            <button type="button" data-cart-del="${item.id}" aria-label="Remove item" class="text-muted hover:text-red-600 text-2xl leading-none cursor-pointer">&times;</button>
          </div>
        </div>
      `,
      )
      .join("");

    container.querySelectorAll("[data-qty-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = cart.find((x) => x.id === Number(btn.dataset.qtyDec));
        if (item) store.updateCartQuantity(item.id, item.quantity - 1);
      });
    });

    container.querySelectorAll("[data-qty-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = cart.find((x) => x.id === Number(btn.dataset.qtyInc));
        if (item) store.updateCartQuantity(item.id, item.quantity + 1);
      });
    });

    container.querySelectorAll("[data-cart-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        store.removeFromCart(btn.dataset.cartDel);
      });
    });
  };

  clearCartBtn?.addEventListener("click", () => {
    store.clearCart();
    store.showToast("Cart cleared");
  });

  checkoutForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const cart = store.getCart();
    if (cart.length === 0) {
      store.showToast("Your cart is empty", true);
      return;
    }

    const orderId = `SL-${Math.floor(100000 + Math.random() * 900000)}`;
    const total = store.formatPrice(store.getCartTotal());
    store.clearCart();
    checkoutForm.reset();

    checkoutStatus.textContent = `Order ${orderId} confirmed (${total}). Thank you for shopping with ShopLite!`;
    checkoutStatus.classList.remove("hidden");
    store.showToast(`Order ${orderId} placed`);
  });

  window.addEventListener("shoplite:store-updated", renderCart);
  renderCart();
})();
