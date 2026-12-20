(() => {
  const store = window.ShopLiteStore;
  if (!store) return;

  const heroSlides = document.querySelector("#heroSlides");
  const categoriesEl = document.querySelector("#categories");
  const bestRatingItemsEl = document.querySelector("#bestRatingItems");
  const featuredCol = document.querySelector("#featuredCol");
  const latestCol = document.querySelector("#latestCol");
  const bestReviewedCol = document.querySelector("#bestReviewedCol");
  const onSaleCol = document.querySelector("#onSaleCol");

  const renderHeroSlides = (items) => {
    if (!heroSlides || items.length === 0) return;

    const featured = items.slice(0, 3);
    heroSlides.innerHTML = featured
      .map(
        (item) => `
        <div class="swiper-slide">
          <div class="w-full h-full flex flex-col lg:flex-row px-6 lg:px-16">
            <div class="w-full lg:w-1/2 flex flex-col items-center justify-center text-center lg:text-left">
              <div class="max-w-xl">
                <h2 class="text-3xl sm:text-5xl xl:text-6xl my-2 uppercase font-extralight">${store.escapeHtml(item.title)}</h2>
                <p class="text-lg sm:text-xl my-3 text-ink/80 line-clamp-2">
                  ${store.escapeHtml(item.description)}
                </p>
                <a
                  href="product.html?id=${item.id}"
                  class="inline-block px-12 py-4 my-2 bg-primary rounded-full text-on-primary uppercase text-sm tracking-wider hover:opacity-90 transition"
                >
                  SHOP PRODUCT
                </a>
              </div>
            </div>
            <div class="w-full lg:w-1/2 h-full flex items-center justify-center">
              <img
                class="object-contain max-h-[380px] sm:max-h-[460px]"
                src="${store.escapeHtml(item.images?.[0] || item.thumbnail)}"
                alt="${store.escapeHtml(item.title)}"
              />
            </div>
          </div>
        </div>
      `,
      )
      .join("");

    if (window.swiperHero && typeof window.swiperHero.update === "function") {
      window.swiperHero.update();
    }
  };

  const renderCategories = (categoryResponses) => {
    if (!categoriesEl) return;

    const categoryCards = categoryResponses
      .map((entry) => entry.products?.[0])
      .filter(Boolean);

    categoriesEl.className =
      "grid grid-cols-2 md:grid-cols-4 gap-6 w-full";
    categoriesEl.innerHTML = categoryCards
      .map((item) => {
        const label =
          store.CATEGORY_LABELS[item.category] ||
          item.category.replace("-", " ");
        return `
          <a
            href="shop.html?category=${encodeURIComponent(item.category)}"
            class="group flex flex-col justify-center items-center gap-4 p-5 border border-line rounded-md hover:border-primary transition"
          >
            <img
              src="${store.escapeHtml(item.thumbnail)}"
              alt="${store.escapeHtml(label)}"
              class="h-32 object-contain group-hover:scale-105 transition duration-300"
            />
            <p class="font-normal group-hover:text-primary transition capitalize">${store.escapeHtml(label)}</p>
          </a>
        `;
      })
      .join("");
  };

  const renderBestRating = (arr) => {
    if (!bestRatingItemsEl) return;

    bestRatingItemsEl.innerHTML = arr
      .map(
        (item) => {
          const inWish = store.isInWishlist(item.id);
          return `
        <div class="swiper-slide" id="product-${item.id}">
          <div class="group flex flex-col justify-between items-center p-5 gap-3 border border-line rounded-md bg-surface hover:border-primary transition h-full">
            <div class="relative h-44 w-full flex items-center justify-center overflow-hidden rounded bg-soft/30">
              <a href="product.html?id=${item.id}" class="w-full h-full flex items-center justify-center p-2">
                <img
                  src="${store.escapeHtml(item.thumbnail)}"
                  alt="${store.escapeHtml(item.title)}"
                  class="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                />
              </a>
              <div class="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition duration-300 z-10">
                <button
                  type="button"
                  data-home-cart="${item.id}"
                  aria-label="Add ${store.escapeHtml(item.title)} to cart"
                  class="p-2.5 rounded-full bg-ink text-surface hover:bg-primary transition shadow-md cursor-pointer"
                >
                  <svg class="w-4 h-4"><use href="#cart-outline"></use></svg>
                </button>
                <button
                  type="button"
                  data-home-wishlist="${item.id}"
                  aria-label="Toggle ${store.escapeHtml(item.title)} in wishlist"
                  class="p-2.5 rounded-full ${inWish ? "bg-primary text-on-primary" : "bg-ink text-surface"} hover:bg-primary hover:text-on-primary transition shadow-md cursor-pointer"
                >
                  <svg class="w-4 h-4"><use href="#heart"></use></svg>
                </button>
              </div>
            </div>
            <div class="flex flex-col items-center gap-2 text-center w-full">
              <a href="product.html?id=${item.id}" class="text-base font-normal text-ink hover:text-primary transition line-clamp-1">${store.escapeHtml(item.title)}</a>
              ${store.renderStars(item.rating, "w-4 h-4")}
              <span class="text-primary font-normal">${store.formatPrice(item.price)}</span>
            </div>
          </div>
        </div>
      `;
        },
      )
      .join("");

    bestRatingItemsEl.querySelectorAll("[data-home-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = arr.find(
          (x) => x.id === Number(btn.dataset.homeCart),
        );
        if (product) store.addToCart(product, 1);
      });
    });

    bestRatingItemsEl
      .querySelectorAll("[data-home-wishlist]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const product = arr.find(
            (x) => x.id === Number(btn.dataset.homeWishlist),
          );
          if (product) store.toggleWishlist(product);
        });
      });

    if (
      window.swiperBestSellingItems &&
      typeof window.swiperBestSellingItems.update === "function"
    ) {
      window.swiperBestSellingItems.update();
    }
  };

  const renderMiniColumn = (container, list, showDiscount = false) => {
    if (!container) return;
    container.innerHTML = list
      .map((item) => {
        const oldPrice = showDiscount
          ? store.getOriginalPrice(item.price, item.discountPercentage)
          : null;
        return `
          <div class="flex items-center gap-4 py-5">
            <a href="product.html?id=${item.id}" class="w-20 h-20 rounded-md border border-line bg-soft p-2 shrink-0 flex items-center justify-center">
              <img
                class="max-h-full max-w-full object-contain"
                src="${store.escapeHtml(item.thumbnail)}"
                alt="${store.escapeHtml(item.title)}"
              />
            </a>
            <div class="flex flex-col justify-between items-start gap-1 min-w-0">
              <a
                href="product.html?id=${item.id}"
                class="font-light text-base hover:text-primary transition line-clamp-2"
              >${store.escapeHtml(item.title)}</a>
              <div class="flex items-center gap-2">
                <span class="text-primary text-base font-normal">${store.formatPrice(item.price)}</span>
                ${oldPrice ? `<del class="text-xs text-muted">${store.formatPrice(oldPrice)}</del>` : ""}
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  };

  const init = async () => {
    try {
      const categoryResponses = await store.fetchCategoryResponses();
      const items = categoryResponses.flatMap((entry) => entry.products ?? []);

      const bestTenItems = [...items]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 10);

      const featured = items.slice(0, 3);
      const latest = [...items].sort((a, b) => b.id - a.id).slice(0, 3);
      const bestReviewed = [...items]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);
      const onSale = [...items]
        .sort((a, b) => b.discountPercentage - a.discountPercentage)
        .slice(0, 3);

      renderHeroSlides(items);
      renderCategories(categoryResponses);
      renderBestRating(bestTenItems);

      renderMiniColumn(featuredCol, featured);
      renderMiniColumn(latestCol, latest);
      renderMiniColumn(bestReviewedCol, bestReviewed);
      renderMiniColumn(onSaleCol, onSale, true);
    } catch (err) {
      console.error("Home page load error:", err);
    }
  };

  init();
})();
