// ==========================================
// 1. DOM ELEMENTS
// انتخاب عناصر HTML
// ==========================================

const DOM = {
  nextBtn: document.querySelector("#nextPage"),
  prevBtn: document.querySelector("#prevPage"),
  pageNumber: document.querySelector("#pageNumber"),
  sortDropdown: document.querySelector("#sortDropdown"),
  total: document.querySelector("#total"),
  start: document.querySelector("#start"),
  end: document.querySelector("#end"),
  sortList: document.querySelector("#sortList"),
  container: document.querySelector("#shopMainContainer"),
  searchInput: document.querySelector("#searchInput"),
  categoryList: document.querySelector("#categoryList"),
  tagList: document.querySelector("#tagList"),
  brandList: document.querySelector("#brandList"),
  priceList: document.querySelector("#priceList"),
};
// همه تگ  های مورد نیاز  از صفحه html اینجا سلکت شده 
// ==========================================
// 2. APP CONFIGURATION
// تنظیمات اصلی برنامه
// ==========================================

const CONFIG = {
  FILTER_LIST_LIMIT: 10,
  USE_CACHE: true,
  CACHE_KEY: "shopLiteProducts",
  ITEMS_PER_PAGE: 12,

  URLS: [
    "https://dummyjson.com/products/category/mobile-accessories",
    "https://dummyjson.com/products/category/laptops",
    "https://dummyjson.com/products/category/smartphones",
    "https://dummyjson.com/products/category/tablets",
  ],
};
//  همه مقدار های ثابتی که لازم داریم اینجاست
const SORT_OPTIONS = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "name-asc": (a, b) => a.title.localeCompare(b.title),
  "name-desc": (a, b) => b.title.localeCompare(a.title),
  "rating-asc": (a, b) => a.rating - b.rating,
  "rating-desc": (a, b) => b.rating - a.rating,
  "discount-asc": (a, b) => a.discountPercentage - b.discountPercentage,
  "discount-desc": (a, b) => b.discountPercentage - a.discountPercentage,
};
const PRICE_RANGES = {
  "under-50": { label: "Under $50", min: 0, max: 50 },
  "50-100": { label: "$50 - $100", min: 50, max: 100 },
  "100-300": { label: "$100 - $300", min: 100, max: 300 },
  "300-1000": { label: "$300 - $1000", min: 300, max: 1000 },
  "over-1000": { label: "Over $1000", min: 1000, max: Infinity },
};
const CATEGORY_LABELS = {
  smartphones: "Phones",
  "mobile-accessories": "Accessories",
  laptops: "Laptops",
  tablets: "Tablets",
};
//  فانکش هایی که برای سورت کردن لازم داریم اینجاست 

const FILTER_RULES = {
  search: (item, value) => item.title.toLowerCase().includes(value),
  category: (item, value) => item.category === value,
  brand: (item, value) => item.brand === value,
  tag: (item, value) => (item.tags ?? []).includes(value),
  price: (item, value) => {
    const range = PRICE_RANGES[value];
    return item.price >= range.min && item.price < range.max;
  },
};
// اینجا  فانکش های برای فیلتر کردن لازمه همون مثل سورت بخش تگ رو نفهیدم
// ==========================================
// 3. APP STATE
// نگهداری اطلاعات و وضعیت فعلی برنامه
// ==========================================

const state = {
  items: [], 
  visibleItems: [], 
  sortKey: "default",
  filters: { search: "", category: "", brand: "", tag: "", price: "" },
  currentPage: 1,
};
//  اینجا وضعیت فعلی صفحه ارری اصلی و فیلتر شده و  سورت کی دیفلت و صفحه فعلی هست 
// ==========================================
// 4. CACHE
// مدیریت ذخیره و خواندن اطلاعات از LocalStorage
// ==========================================

const getCache = () => {
  try {
    const cachedData = localStorage.getItem(CONFIG.CACHE_KEY);

    return cachedData ? JSON.parse(cachedData) : null;
  } catch (err) {
    localStorage.removeItem(CONFIG.CACHE_KEY);
    return null;
  }
};

const saveCache = (data) => {
  try {
    localStorage.setItem(CONFIG.CACHE_KEY, JSON.stringify(data));
  } catch (err) {
    console.log("Cache Error:", err);
  }
};

// ==========================================
// 5. API
// دریافت اطلاعات از سرور
// ==========================================

const fetchProducts = async () => {
  const responses = await Promise.all(CONFIG.URLS.map((url) => fetch(url)));

  const invalidResponse = responses.find((res) => !res.ok);

  if (invalidResponse) {
    throw new Error(`Response status: ${invalidResponse.status}`);
  }

  return Promise.all(responses.map((res) => res.json()));
};
//  اینجا درخواست برای ای پی ای هست با پرامیس ال و مپ  برای هر 4 تا درخواست و تبدیل به جیسون میشع و بر میگردونه 
// ==========================================
// 6. DATA
// آماده‌سازی و مدیریت اطلاعات محصولات
// ==========================================

const getProducts = async () => {
  if (CONFIG.USE_CACHE) {
    const cachedData = getCache();

    if (cachedData) {
      console.log("Loaded from Cache");
      return cachedData;
    }
  }

  const result = await fetchProducts();

  if (CONFIG.USE_CACHE) {
    saveCache(result);
  }

  return result;
};

const loadItems = async () => {
  const result = await getProducts();
  
  state.items = result.flatMap((elem) => elem.products);
};
//  دوتا بحش جدا هست اولی اینکه چک میکنه توی کش دیتا ها رو داریم اگه اره از اونجا برمیگردونه اگه نه درخواست میدع و بخش دوم  همه محصولات رو توی ارری استد و بخش ایتمز میزاره و همه رو از 4 تا یه یه ارری میزاره چون 4 درخواست 4 ارری میداد
// ****************************************************************************
const matchesFilters = (item) => {
  return Object.entries(state.filters).every(([key, value]) => {
    if (!value) return true;
    return FILTER_RULES[key](item, value);
  });
};
// *************************************************************************
const updateVisibleItems = () => {
  const list = state.items.filter(matchesFilters);
  const compare = SORT_OPTIONS[state.sortKey];

  if (compare) {
    list.sort(compare);
  }

  state.visibleItems = list;
};
//********************************************************** این بهش رو نفهیدم

// ==========================================
// 7. PAGINATION LOGIC
// محاسبات مربوط به صفحه‌بندی
// ==========================================

const getTotalPages = () => {
  return Math.ceil(state.visibleItems.length / CONFIG.ITEMS_PER_PAGE);
};

const getPageData = () => {
  const start = (state.currentPage - 1) * CONFIG.ITEMS_PER_PAGE;
  const end = start + CONFIG.ITEMS_PER_PAGE;

  return {
    start,
    end,
    products: state.visibleItems.slice(start, end),
  };
};
// ==========================================
// 8. PAGINATION UI
// نمایش اطلاعات و دکمه‌های صفحه‌بندی
// ==========================================

const updatePaginationInfo = ({ start, end }) => {
  DOM.total.textContent = state.visibleItems.length;

  DOM.start.textContent = state.visibleItems.length === 0 ? 0 : start + 1;

  DOM.end.textContent = Math.min(end, state.visibleItems.length);
};

const updateButtons = () => {
  const totalPages = getTotalPages();

  DOM.pageNumber.querySelectorAll(".page-item").forEach((el) => el.remove());

  for (let i = 1; i <= totalPages; i++) {
    const element = document.createElement("div");

    element.className = "page-item";

    element.innerHTML = `
      <button class="${
        i === state.currentPage ? "text-primary" : "text-ink"
      } hover:text-primary transition duration-300 ease-in-out">
        ${i}
      </button>
    `;

    const button = element.querySelector("button");

    button.addEventListener("click", () => {
      goToPage(i);
    });

    DOM.pageNumber.insertBefore(element, DOM.nextBtn);
  }

  DOM.prevBtn.disabled = state.currentPage === 1;

  DOM.nextBtn.disabled = state.currentPage >= totalPages;
};

// ==========================================
// 9. PRODUCT RENDERING
// ساخت و نمایش کارت‌های محصولات
// ==========================================

const renderProducts = (products) => {
  DOM.container.innerHTML = "";
  if (products.length === 0) {
    DOM.container.innerHTML = `<p class="w-full text-center py-20">No products found.</p>`;
    return;
  }
  products.forEach((product) => {
    DOM.container.innerHTML += `
      <div class="flex flex-col justify-center items-center w-1/5 gap-6 p-1 sm:p-2 lg:p-4 xl:p-6 border border-line rounded-md">

        <img
          src="${product.thumbnail}"
          alt="${product.title}"
        />

        <p>${product.title}</p>

        <span class="text-primary">
          $${product.price}
        </span>

      </div>
    `;
  });
};

// ==========================================
// 10. PAGE RENDERING
// هماهنگ کردن محاسبات، رندر و اطلاعات صفحه
// ==========================================

const showPage = () => {
  const pageData = getPageData();

  renderProducts(pageData.products);

  updatePaginationInfo(pageData);

  updateButtons();
};

// ==========================================
// 11. NAVIGATION
// مدیریت جابه‌جایی بین صفحات
// ==========================================

const goToPage = (page) => {
  const totalPages = getTotalPages();

  // جلوگیری از رفتن به صفحات نامعتبر
  if (page < 1 || page > totalPages) return;

  state.currentPage = page;

  showPage();

  DOM.container.scrollIntoView({
    behavior: "smooth",
  });
};

const nextPage = () => {
  goToPage(state.currentPage + 1);
};

const prevPage = () => {
  goToPage(state.currentPage - 1);
};
// ==========================================
// SIDEBAR FILTERS
// ساخت لیست فیلترها از روی داده
// ==========================================

const getTopValues = (items, getValues, limit) => {
  const counts = {};

  items.forEach((item) => {
    getValues(item).forEach((value) => {
      counts[value] = (counts[value] || 0) + 1;
    });
  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([value]) => value);
};

const renderFilterList = (container, filterKey, options) => {
  container.innerHTML = options
    .map(
      ({ value, label }) => `
        <li>
          <a
            href="#"
            data-filter="${filterKey}"
            data-value="${value}"
            class="${state.filters[filterKey] === value ? "text-primary" : ""} hover:text-primary transition duration-300 ease-in-out capitalize"
          >
            ${label}
          </a>
        </li>
      `,
    )
    .join("");
};

const renderSidebar = () => {
  const toOptions = (values) =>
    values.map((value) => ({ value, label: value }));

  const categories = getTopValues(state.items, (item) => [item.category], 10);
const allBrands = getTopValues(
  state.items,
  (item) => [item.brand].filter(Boolean),
  Infinity
);
const brands = allBrands.slice(0, CONFIG.FILTER_LIST_LIMIT);

const hiddenTags = [
  "electronics",
  ...categories,
  ...allBrands.map((brand) => brand.toLowerCase()),
];
const tags = getTopValues(
  state.items,
  (item) =>
    (item.tags ?? []).filter(
      (tag) => !hiddenTags.some((hidden) => tag.includes(hidden))
    ),
  CONFIG.FILTER_LIST_LIMIT
);

  renderFilterList(DOM.categoryList, "category", [
    { value: "", label: "All" },
    ...categories.map((value) => ({
      value,
           label: CATEGORY_LABELS[value] ?? value.replace("-", " "),
    })),
  ]);
  renderFilterList(DOM.tagList, "tag", toOptions(tags));
  renderFilterList(DOM.brandList, "brand", toOptions(brands));
  renderFilterList(
    DOM.priceList,
    "price",
    Object.entries(PRICE_RANGES).map(([value, range]) => ({
      value,
      label: range.label,
    })),
  );
};

const applyFilters = () => {
  updateVisibleItems();
  state.currentPage = 1;
  showPage();
};

const handleFilterClick = (event) => {
  const link = event.target.closest("[data-filter]");
  if (!link) return;

  event.preventDefault();

  const { filter, value } = link.dataset;
  state.filters[filter] = state.filters[filter] === value ? "" : value;

  applyFilters();
  renderSidebar();
};
// ==========================================
// 12. EVENT LISTENERS
// اتصال رویدادها به عناصر HTML
// ==========================================

const initEvents = () => {
  DOM.sortList.addEventListener("click", (event) => {
    const option = event.target.closest("[data-sort]");
    if (!option) return;

    state.sortKey = option.dataset.sort;
    updateVisibleItems();
    state.currentPage = 1;
    showPage();
  });
  DOM.sortDropdown.addEventListener("click", (event) => {
    DOM.sortList.classList.toggle("hidden");
  });
  DOM.nextBtn.addEventListener("click", nextPage);

  DOM.prevBtn.addEventListener("click", prevPage);
  DOM.searchInput.addEventListener("input", (event) => {
    state.filters.search = event.target.value.trim().toLowerCase();
    applyFilters();
  });

  [DOM.categoryList, DOM.tagList, DOM.brandList, DOM.priceList].forEach(
    (list) => list.addEventListener("click", handleFilterClick),
  );
};

// ==========================================
// 13. INITIALIZATION
// راه‌اندازی اولیه برنامه
// ==========================================
const init = async () => {
  try {
    await loadItems();
    updateVisibleItems();
    renderSidebar();
    showPage();
    initEvents();
  } catch (err) {
    console.error("Application Error:", err);
  }
};

// اجرای برنامه
init();
