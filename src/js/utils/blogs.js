(() => {
  const store = window.ShopLiteStore;
  if (!store) return;

  const PER_PAGE = 9;
  let allProducts = [];
  let filteredProducts = [];
  let currentCategory = "";
  let currentTag = "";
  let searchQuery = "";
  let sortMode = "default";
  let currentPage = 1;

  const gridEl = document.getElementById("blogGrid");
  const countEl = document.getElementById("blogCountText");
  const paginationEl = document.getElementById("blogPagination");
  const categoryListEl = document.getElementById("blogCategoryList");
  const tagListEl = document.getElementById("blogTagList");
  const searchInput = document.getElementById("blogSearchInput");
  const sortSelect = document.getElementById("blogSortSelect");

  const applyFilters = () => {
    filteredProducts = allProducts.filter((product) => {
      const matchCat = !currentCategory || product.category === currentCategory;
      const matchTag = !currentTag || (product.tags ?? []).includes(currentTag);
      const matchSearch =
        !searchQuery ||
        product.title.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery) ||
        (product.brand || "").toLowerCase().includes(searchQuery);
      return matchCat && matchTag && matchSearch;
    });

    if (sortMode === "title-asc") {
      filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortMode === "title-desc") {
      filteredProducts.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortMode === "rating-desc") {
      filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    currentPage = 1;
    renderPage();
  };

  const renderCategories = () => {
    const options = [{ value: "", label: "All" }].concat(
      store.TECH_CATEGORIES.map((cat) => ({
        value: cat,
        label: store.CATEGORY_LABELS[cat] || cat.replace("-", " "),
      })),
    );

    categoryListEl.innerHTML = options
      .map(
        (opt) => `
        <li>
          <a
            href="#"
            data-blog-cat="${store.escapeHtml(opt.value)}"
            class="capitalize hover:text-primary transition ${currentCategory === opt.value ? "text-primary font-normal" : "text-muted"}"
          >
            ${store.escapeHtml(opt.label)}
          </a>
        </li>
      `,
      )
      .join("");

    categoryListEl.querySelectorAll("[data-blog-cat]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        currentCategory = a.dataset.blogCat;
        renderCategories();
        applyFilters();
      });
    });
  };

  const renderTags = () => {
    const tagCounts = {};
    allProducts.forEach((p) => {
      (p.tags ?? []).forEach((t) => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });

    const topTags = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag]) => tag);

    tagListEl.innerHTML = topTags
      .map(
        (tag) => `
        <li>
          <button
            type="button"
            data-blog-tag="${store.escapeHtml(tag)}"
            class="px-3 py-1 rounded border text-xs capitalize transition cursor-pointer ${
              currentTag === tag
                ? "border-primary bg-primary text-on-primary"
                : "border-line text-muted hover:border-primary hover:text-primary"
            }"
          >
            ${store.escapeHtml(tag)}
          </button>
        </li>
      `,
      )
      .join("");

    tagListEl.querySelectorAll("[data-blog-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.blogTag;
        currentTag = currentTag === val ? "" : val;
        renderTags();
        applyFilters();
      });
    });
  };

  const renderPage = () => {
    const total = filteredProducts.length;
    const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
    const start = (currentPage - 1) * PER_PAGE;
    const end = Math.min(start + PER_PAGE, total);
    const slice = filteredProducts.slice(start, end);

    countEl.textContent =
      total === 0
        ? "Showing 0 results"
        : `Showing ${start + 1}-${end} of ${total} results`;

    if (slice.length === 0) {
      gridEl.innerHTML = `<p class="col-span-full text-center py-12 text-muted">No articles found.</p>`;
    } else {
      gridEl.innerHTML = slice
        .map((product) => {
          const catLabel =
            store.CATEGORY_LABELS[product.category] ||
            String(product.category || "").replace("-", " ");
          return `
            <article class="border border-line rounded-xl overflow-hidden flex flex-col bg-surface hover:border-primary transition">
              <div class="relative h-52 bg-soft/40 p-4 flex items-center justify-center">
                <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-primary text-on-primary text-xs uppercase">${store.escapeHtml(catLabel)}</span>
                <a href="single-post.html?id=${product.id}" class="w-full h-full flex items-center justify-center">
                  <img
                    src="${store.escapeHtml(product.thumbnail)}"
                    alt="${store.escapeHtml(product.title)}"
                    class="max-h-full max-w-full object-contain hover:scale-105 transition duration-300"
                  />
                </a>
              </div>
              <div class="p-5 flex flex-col justify-between flex-1 gap-3">
                <div class="space-y-2">
                  <div class="flex items-center justify-between text-xs text-muted">
                    <span>${store.escapeHtml(product.brand || "ShopLite")}</span>
                    <span>${store.formatPrice(product.price)}</span>
                  </div>
                  <h2 class="text-lg font-normal text-ink line-clamp-1">
                    <a href="single-post.html?id=${product.id}" class="hover:text-primary transition">${store.escapeHtml(product.title)}</a>
                  </h2>
                  <p class="text-sm text-muted line-clamp-3">${store.escapeHtml(product.description)}</p>
                </div>
                <a
                  href="single-post.html?id=${product.id}"
                  class="self-start text-sm underline text-ink hover:text-primary transition"
                >
                  Read More
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    }

    paginationEl.innerHTML = "";
    for (let p = 1; p <= totalPages; p += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = String(p);
      btn.className = `px-3 py-1 rounded border cursor-pointer ${
        p === currentPage
          ? "border-primary text-primary font-normal"
          : "border-line text-ink hover:border-primary"
      }`;
      btn.addEventListener("click", () => {
        currentPage = p;
        renderPage();
        gridEl.scrollIntoView({ behavior: "smooth" });
      });
      paginationEl.appendChild(btn);
    }
  };

  const init = async () => {
    searchInput?.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilters();
    });

    sortSelect?.addEventListener("change", (e) => {
      sortMode = e.target.value;
      applyFilters();
    });

    try {
      allProducts = await store.getAllProducts();
      renderCategories();
      renderTags();
      applyFilters();
    } catch (err) {
      console.error("Blog load error:", err);
      countEl.textContent = "Failed to load articles.";
    }
  };

  init();
})();
