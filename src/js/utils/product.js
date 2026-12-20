(() => {
  const store = window.ShopLiteStore;
  if (!store) return;

  const statusEl = document.getElementById("productStatus");
  const detailSection = document.getElementById("productDetailSection");
  const tabsSection = document.getElementById("productTabsSection");
  const relatedSection = document.getElementById("relatedItemsSection");

  const mainImg = document.getElementById("productMainImage");
  const thumbsWrap = document.getElementById("productThumbs");
  const qtyInput = document.getElementById("productQtyInput");
  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");
  const wishlistBtn = document.getElementById("wishlistToggleBtn");

  let activeProduct = null;
  let selectedReviewRating = 5;

  const updateWishlistBtnState = () => {
    if (!activeProduct || !wishlistBtn) return;
    const saved = store.isInWishlist(activeProduct.id);
    wishlistBtn.setAttribute("aria-pressed", String(saved));
    wishlistBtn.classList.toggle("bg-primary", saved);
    wishlistBtn.classList.toggle("bg-ink", !saved);
  };

  const renderGallery = (product) => {
    const images =
      Array.isArray(product.images) && product.images.length > 0
        ? product.images
        : [product.thumbnail];

    const setActiveImage = (src, activeBtn) => {
      mainImg.src = src;
      mainImg.alt = product.title;
      thumbsWrap.querySelectorAll("button").forEach((btn) => {
        const isCurrent = btn === activeBtn;
        btn.classList.toggle("border-primary", isCurrent);
        btn.classList.toggle("border-line", !isCurrent);
      });
    };

    thumbsWrap.innerHTML = images
      .map(
        (imgSrc, idx) => `
        <button
          type="button"
          class="w-20 h-20 sm:w-24 sm:h-24 p-2 rounded-lg border ${
            idx === 0 ? "border-primary" : "border-line"
          } bg-surface flex items-center justify-center shrink-0 hover:border-primary transition cursor-pointer"
          aria-label="View image ${idx + 1}"
        >
          <img src="${store.escapeHtml(imgSrc)}" alt="${store.escapeHtml(product.title)}" class="w-full h-full object-contain" />
        </button>
      `,
      )
      .join("");

    const thumbBtns = thumbsWrap.querySelectorAll("button");
    thumbBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => setActiveImage(images[idx], btn));
    });

    setActiveImage(images[0], thumbBtns[0]);
  };

  const renderProductDetails = (product) => {
    activeProduct = product;
    document.title = `${product.title} - ShopLite`;

    renderGallery(product);

    document.getElementById("productTitle").textContent = product.title;
    document.getElementById("productPrice").textContent = store.formatPrice(
      product.price,
    );

    const oldPrice = store.getOriginalPrice(
      product.price,
      product.discountPercentage,
    );
    const oldPriceEl = document.getElementById("productOldPrice");
    const discountBadge = document.getElementById("productDiscountBadge");
    if (oldPrice && product.discountPercentage >= 1) {
      oldPriceEl.textContent = store.formatPrice(oldPrice);
      oldPriceEl.classList.remove("hidden");
      discountBadge.textContent = `-${Math.round(product.discountPercentage)}%`;
      discountBadge.classList.remove("hidden");
    }

    document.getElementById("productRatingStars").innerHTML = store.renderStars(
      product.rating,
      "w-4 h-4",
    );
    document.getElementById("productRatingText").textContent =
      `(${Number(product.rating).toFixed(1)})`;

    document.getElementById("productDescription").textContent =
      product.description;

    const specsQuick = [
      { label: "BRAND", value: product.brand || "Generic" },
      { label: "AVAILABILITY", value: product.availabilityStatus || "In Stock" },
      { label: "WARRANTY", value: product.warrantyInformation || "Standard" },
      {
        label: "MIN ORDER",
        value: `${product.minimumOrderQuantity || 1} unit(s)`,
      },
    ];
    document.getElementById("productSpecsQuick").innerHTML = specsQuick
      .map(
        (spec) => `
        <div>
          <span class="block uppercase underline text-xs tracking-wider text-ink font-normal mb-1">${spec.label}</span>
          <span class="text-muted">${store.escapeHtml(spec.value)}</span>
        </div>
      `,
      )
      .join("");

    const maxStock = Number(product.stock) > 0 ? Number(product.stock) : 1;
    qtyInput.max = String(maxStock);
    document.getElementById("productStockLabel").textContent =
      `${product.stock ?? 0} in stock`;

    document.getElementById("productSku").textContent = product.sku || `#${product.id}`;

    const catLabel =
      store.CATEGORY_LABELS[product.category] ||
      String(product.category || "").replace("-", " ");
    document.getElementById("productCategoryLinks").innerHTML = `
      <a href="shop.html?category=${encodeURIComponent(product.category)}" class="text-muted hover:text-primary transition capitalize">
        ${store.escapeHtml(catLabel)}
      </a>
    `;

    const tags = Array.isArray(product.tags) ? product.tags : [];
    document.getElementById("productTagLinks").innerHTML =
      tags.length > 0
        ? tags
            .map(
              (tag) =>
                `<a href="shop.html?search=${encodeURIComponent(tag)}" class="text-muted hover:text-primary transition">${store.escapeHtml(tag)}</a>`,
            )
            .join(", ")
        : `<span class="text-muted">None</span>`;

    // Tabs content
    document.getElementById("tabDescText").textContent = product.description;
    const dims = product.dimensions
      ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
      : "N/A";
    const bullets = [
      `Brand: ${product.brand || "N/A"}`,
      `Weight: ${product.weight ? `${product.weight} g` : "N/A"}`,
      `Dimensions: ${dims}`,
    ];
    document.getElementById("tabDescBullets").innerHTML = bullets
      .map((b) => `<li>${store.escapeHtml(b)}</li>`)
      .join("");

    const additionalRows = [
      ["SKU", product.sku || `#${product.id}`],
      ["Brand", product.brand || "N/A"],
      ["Category", catLabel],
      ["Weight", product.weight ? `${product.weight} g` : "N/A"],
      ["Dimensions", dims],
      ["Warranty", product.warrantyInformation || "N/A"],
      ["Availability", product.availabilityStatus || "N/A"],
    ];
    document.getElementById("additionalInfoList").innerHTML = additionalRows
      .map(
        ([k, v]) => `
        <div class="flex justify-between py-3 gap-4">
          <dt class="font-normal text-ink">${store.escapeHtml(k)}</dt>
          <dd class="text-muted text-right">${store.escapeHtml(v)}</dd>
        </div>
      `,
      )
      .join("");

    document.getElementById("tabReturnText").textContent =
      product.returnPolicy || "30 days return policy.";
    document.getElementById("tabShippingText").textContent =
      product.shippingInformation || "Ships in 2-3 business days.";
    document.getElementById("tabWarrantyText").textContent =
      product.warrantyInformation || "Standard manufacturer warranty.";

    renderReviews(product);
    updateWishlistBtnState();

    statusEl.classList.add("hidden");
    detailSection.classList.remove("hidden");
    detailSection.classList.add("grid");
    tabsSection.classList.remove("hidden");
  };

  const renderReviews = (product) => {
    const apiReviews = Array.isArray(product.reviews) ? product.reviews : [];
    const customReviews = store.getCustomReviews(product.id);
    const allReviews = [...customReviews, ...apiReviews];

    document.getElementById("reviewsTabCount").textContent = String(
      allReviews.length,
    );

    const reviewsList = document.getElementById("reviewsList");
    if (allReviews.length === 0) {
      reviewsList.innerHTML = `<p class="text-muted">No reviews yet. Be the first to review this product.</p>`;
      return;
    }

    reviewsList.innerHTML = allReviews
      .map((rev) => {
        const formattedDate = rev.date
          ? new Date(rev.date).toLocaleDateString("en-US")
          : "";
        return `
          <article class="border border-line rounded-xl p-5 flex flex-col gap-3 bg-surface">
            <div class="flex items-center justify-between gap-2">
              ${store.renderStars(rev.rating, "w-4 h-4")}
              <span class="text-xs text-muted">${store.escapeHtml(formattedDate)}</span>
            </div>
            <p class="font-normal text-base text-ink">${store.escapeHtml(rev.reviewerName || "Anonymous")}</p>
            <p class="text-sm text-muted leading-relaxed">${store.escapeHtml(rev.comment)}</p>
          </article>
        `;
      })
      .join("");
  };

  const renderRelated = async (product) => {
    try {
      const all = await store.getAllProducts();
      const sameCategory = all.filter(
        (item) => item.category === product.category && item.id !== product.id,
      );
      const others = all.filter(
        (item) => item.category !== product.category && item.id !== product.id,
      );
      const related = [...sameCategory, ...others].slice(0, 4);

      if (related.length === 0) return;

      const grid = document.getElementById("relatedItemsGrid");
      grid.innerHTML = related
        .map(
          (item) => {
            const inWish = store.isInWishlist(item.id);
            return `
          <div class="group border border-line rounded-xl p-5 flex flex-col justify-between gap-3 bg-surface hover:border-primary transition">
            <div class="relative h-44 w-full flex items-center justify-center overflow-hidden rounded bg-soft/30">
              <a href="product.html?id=${item.id}" class="w-full h-full flex items-center justify-center p-2">
                <img src="${store.escapeHtml(item.thumbnail)}" alt="${store.escapeHtml(item.title)}" class="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300" />
              </a>
              <div class="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition duration-300 z-10">
                <button
                  type="button"
                  data-related-cart="${item.id}"
                  aria-label="Add ${store.escapeHtml(item.title)} to cart"
                  class="p-2.5 rounded-full bg-ink text-surface hover:bg-primary transition shadow-md cursor-pointer"
                >
                  <svg class="w-4 h-4"><use href="#cart-outline"></use></svg>
                </button>
                <button
                  type="button"
                  data-related-wishlist="${item.id}"
                  aria-label="Toggle wishlist"
                  class="p-2.5 rounded-full ${inWish ? "bg-primary text-on-primary" : "bg-ink text-surface"} hover:bg-primary hover:text-on-primary transition shadow-md cursor-pointer"
                >
                  <svg class="w-4 h-4"><use href="#heart"></use></svg>
                </button>
              </div>
            </div>
            <div class="flex flex-col items-center gap-1.5 text-center pt-1">
              <a href="product.html?id=${item.id}" class="text-base font-normal text-ink hover:text-primary transition line-clamp-1">${store.escapeHtml(item.title)}</a>
              ${store.renderStars(item.rating, "w-4 h-4")}
              <span class="text-primary font-normal">${store.formatPrice(item.price)}</span>
            </div>
          </div>
        `;
          },
        )
        .join("");

      grid.querySelectorAll("[data-related-cart]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = related.find(
            (x) => x.id === Number(btn.dataset.relatedCart),
          );
          if (item) store.addToCart(item, 1);
        });
      });

      grid.querySelectorAll("[data-related-wishlist]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = related.find(
            (x) => x.id === Number(btn.dataset.relatedWishlist),
          );
          if (item) {
            const saved = store.toggleWishlist(item);
            btn.classList.toggle("bg-primary", saved);
            btn.classList.toggle("text-on-primary", saved);
            btn.classList.toggle("bg-ink", !saved);
            btn.classList.toggle("text-surface", !saved);
          }
        });
      });

      relatedSection.classList.remove("hidden");
    } catch (err) {
      console.error("Related items error:", err);
    }
  };

  const initTabs = () => {
    const tabBtns = Array.from(document.querySelectorAll(".product-tab-btn"));
    const panels = {
      "tab-desc": document.getElementById("panel-desc"),
      "tab-additional": document.getElementById("panel-additional"),
      "tab-shipping": document.getElementById("panel-shipping"),
      "tab-reviews": document.getElementById("panel-reviews"),
    };

    const selectTab = (selectedBtn) => {
      tabBtns.forEach((btn) => {
        const isSelected = btn === selectedBtn;
        btn.setAttribute("aria-selected", String(isSelected));
        const panel = panels[btn.id];
        if (panel) {
          if (isSelected) {
            panel.removeAttribute("hidden");
            panel.setAttribute("tabindex", "0");
          } else {
            panel.setAttribute("hidden", "until-found");
            panel.removeAttribute("tabindex");
          }
        }
      });
    };

    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => selectTab(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          const next = tabBtns[(idx + 1) % tabBtns.length];
          next.focus();
          selectTab(next);
        } else if (e.key === "ArrowLeft") {
          const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
          prev.focus();
          selectTab(prev);
        }
      });
    });

    Object.entries(panels).forEach(([tabId, panel]) => {
      panel?.addEventListener("beforematch", () => {
        const btn = document.getElementById(tabId);
        if (btn) selectTab(btn);
      });
    });
  };

  const initReviewForm = () => {
    const picker = document.getElementById("reviewRatingPicker");
    const buttons = picker.querySelectorAll("[data-rate]");
    const form = document.getElementById("addReviewForm");

    const paintStars = (rating) => {
      buttons.forEach((btn) => {
        const val = Number(btn.dataset.rate);
        const useEl = btn.querySelector("use");
        useEl.setAttribute("href", val <= rating ? "#star-fill" : "#star-empty");
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedReviewRating = Number(btn.dataset.rate);
        paintStars(selectedReviewRating);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!activeProduct) return;

      const reviewerName = document.getElementById("reviewerName").value.trim();
      const reviewerEmail = document.getElementById("reviewerEmail").value.trim();
      const comment = document.getElementById("reviewerComment").value.trim();

      store.addCustomReview(activeProduct.id, {
        rating: selectedReviewRating,
        reviewerName,
        reviewerEmail,
        comment,
        date: new Date().toISOString(),
      });

      form.reset();
      selectedReviewRating = 5;
      paintStars(5);
      renderReviews(activeProduct);
      store.showToast("Review submitted");
    });
  };

  const initControls = () => {
    qtyMinus.addEventListener("click", () => {
      const current = Number(qtyInput.value) || 1;
      qtyInput.value = String(Math.max(1, current - 1));
    });

    qtyPlus.addEventListener("click", () => {
      const max = Number(qtyInput.max) || 99;
      const current = Number(qtyInput.value) || 1;
      qtyInput.value = String(Math.min(max, current + 1));
    });

    document.getElementById("addToCartBtn").addEventListener("click", () => {
      if (!activeProduct) return;
      store.addToCart(activeProduct, Number(qtyInput.value) || 1);
    });

    document.getElementById("orderNowBtn").addEventListener("click", () => {
      if (!activeProduct) return;
      store.addToCart(activeProduct, Number(qtyInput.value) || 1);
      window.location.href = "cart.html";
    });

    wishlistBtn.addEventListener("click", () => {
      if (!activeProduct) return;
      store.toggleWishlist(activeProduct);
      updateWishlistBtnState();
    });

    window.addEventListener("shoplite:store-updated", updateWishlistBtnState);
  };

  const init = async () => {
    initTabs();
    initReviewForm();
    initControls();

    try {
      const params = new URLSearchParams(window.location.search);
      let id = params.get("id");

      if (!id) {
        const all = await store.getAllProducts();
        if (all.length > 0) {
          id = all[0].id;
        }
      }

      const product = await store.getProductById(id);
      renderProductDetails(product);
      renderRelated(product);
    } catch (err) {
      console.error(err);
      statusEl.textContent = "Could not load product details.";
      statusEl.classList.add("text-red-600");
    }
  };

  init();
})();
