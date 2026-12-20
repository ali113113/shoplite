(() => {
  const store = window.ShopLiteStore;
  if (!store) return;

  const statusEl = document.getElementById("postStatus");
  const contentEl = document.getElementById("singlePostContent");

  const renderPost = (product) => {
    document.title = `${product.title} - ShopLite Blog`;

    const catLabel =
      store.CATEGORY_LABELS[product.category] ||
      String(product.category || "").replace("-", " ");

    document.getElementById("postBreadcrumbTitle").textContent = product.title;
    document.getElementById("postCategoryBadge").textContent = catLabel;
    document.getElementById("postBrandText").textContent =
      `${product.brand || "ShopLite"} — ${store.formatPrice(product.price)}`;
    document.getElementById("postRatingStars").innerHTML = store.renderStars(
      product.rating,
      "w-4 h-4",
    );
    document.getElementById("postTitle").textContent = product.title;

    const img = document.getElementById("postImage");
    img.src = product.images?.[0] || product.thumbnail;
    img.alt = product.title;

    document.getElementById("postDescription").textContent = product.description;

    const dims = product.dimensions
      ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
      : "N/A";
    const specs = [
      ["Price", store.formatPrice(product.price)],
      ["Availability", `${product.availabilityStatus || "In Stock"} (${product.stock ?? 0})`],
      ["SKU", product.sku || `#${product.id}`],
      ["Warranty", product.warrantyInformation || "Standard"],
      ["Shipping", product.shippingInformation || "2-3 business days"],
      ["Return Policy", product.returnPolicy || "30 days return policy"],
      ["Dimensions", dims],
      ["Weight", product.weight ? `${product.weight} g` : "N/A"],
    ];

    document.getElementById("postSpecsGrid").innerHTML = specs
      .map(
        ([k, v]) => `
        <div class="flex justify-between gap-3 border-b border-line/60 pb-2">
          <dt class="font-normal text-ink">${store.escapeHtml(k)}</dt>
          <dd class="text-muted text-right">${store.escapeHtml(v)}</dd>
        </div>
      `,
      )
      .join("");

    document.getElementById("postProductLink").href =
      `product.html?id=${product.id}`;

    document
      .getElementById("postAddToCartBtn")
      .addEventListener("click", () => store.addToCart(product, 1));

    const reviews = [
      ...store.getCustomReviews(product.id),
      ...(product.reviews ?? []),
    ];
    document.getElementById("postReviewsCount").textContent = String(
      reviews.length,
    );
    const reviewsList = document.getElementById("postReviewsList");

    reviewsList.innerHTML =
      reviews.length > 0
        ? reviews
            .map(
              (rev) => `
              <div class="border border-line rounded-xl p-5 space-y-2 bg-surface">
                <div class="flex items-center justify-between">
                  ${store.renderStars(rev.rating, "w-4 h-4")}
                  <span class="text-xs text-muted">${
                    rev.date
                      ? new Date(rev.date).toLocaleDateString("en-US")
                      : ""
                  }</span>
                </div>
                <p class="font-normal text-base text-ink">${store.escapeHtml(rev.reviewerName)}</p>
                <p class="text-sm text-muted">${store.escapeHtml(rev.comment)}</p>
              </div>
            `,
            )
            .join("")
        : `<p class="text-muted">No reviews available for this product yet.</p>`;

    statusEl.classList.add("hidden");
    contentEl.classList.remove("hidden");
  };

  const renderRelatedPosts = async (product) => {
    try {
      const all = await store.getAllProducts();
      const related = all
        .filter((p) => p.id !== product.id)
        .sort((a, b) =>
          a.category === product.category ? -1 : b.category === product.category ? 1 : 0,
        )
        .slice(0, 3);

      document.getElementById("relatedPostsGrid").innerHTML = related
        .map(
          (item) => `
          <article class="border border-line rounded-xl p-4 flex flex-col justify-between gap-3 bg-surface hover:border-primary transition">
            <a href="single-post.html?id=${item.id}" class="h-36 bg-soft/40 rounded flex items-center justify-center p-2">
              <img src="${store.escapeHtml(item.thumbnail)}" alt="${store.escapeHtml(item.title)}" class="max-h-full max-w-full object-contain" />
            </a>
            <div class="space-y-1">
              <h3 class="text-base font-normal text-ink line-clamp-1">
                <a href="single-post.html?id=${item.id}" class="hover:text-primary transition">${store.escapeHtml(item.title)}</a>
              </h3>
              <p class="text-xs text-muted line-clamp-2">${store.escapeHtml(item.description)}</p>
            </div>
            <a href="single-post.html?id=${item.id}" class="text-xs underline hover:text-primary transition">Read More</a>
          </article>
        `,
        )
        .join("");
    } catch (err) {
      console.error("Related posts error:", err);
    }
  };

  const init = async () => {
    try {
      const params = new URLSearchParams(window.location.search);
      let id = params.get("id");
      if (!id) {
        const all = await store.getAllProducts();
        if (all.length > 0) id = all[0].id;
      }
      const product = await store.getProductById(id);
      renderPost(product);
      renderRelatedPosts(product);
    } catch (err) {
      console.error("Single post error:", err);
      statusEl.textContent = "Could not load article.";
      statusEl.classList.add("text-red-600");
    }
  };

  init();
})();
