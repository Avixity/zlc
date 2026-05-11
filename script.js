const products = [
  {
    id: 1,
    name: "Lush Life High Fade",
    price: 8490,
    style: "High",
    colors: ["Pink", "Cream"],
    sizes: ["6", "7", "8", "9", "10", "11"],
    image: "1.png",
    badge: "Best Seller",
    tint: "linear-gradient(135deg, rgba(248, 168, 201, 0.4), rgba(255,255,255,0.1), rgba(245, 245, 220, 0.2))",
  },
  {
    id: 2,
    name: "Backseat Glitter Low",
    price: 7990,
    style: "Low",
    colors: ["Black", "Cream"],
    sizes: ["6", "8", "9", "10", "11", "12"],
    image: "2.png",
    badge: "New Drop",
    tint: "linear-gradient(135deg, rgba(10, 10, 10, 0.18), transparent, rgba(248, 168, 201, 0.24))",
  },
  {
    id: 3,
    name: "Cassette Crush High",
    price: 9290,
    style: "High",
    colors: ["Pink", "Black"],
    sizes: ["5", "6", "7", "8", "9", "10", "11"],
    image: "3.png",
    badge: "Limited",
    tint: "linear-gradient(135deg, rgba(245, 245, 220, 0.35), rgba(248, 168, 201, 0.14), rgba(10, 10, 10, 0.15))",
  },
  {
    id: 4,
    name: "Midnight Chorus Low",
    price: 8390,
    style: "Low",
    colors: ["Black", "Pink"],
    sizes: ["7", "8", "9", "10", "11", "12", "13"],
    image: "4.png",
    badge: "Hot Pick",
    tint: "linear-gradient(135deg, rgba(10, 10, 10, 0.22), rgba(248, 168, 201, 0.18), transparent)",
  },
  {
    id: 5,
    name: "Polaroid Rush High",
    price: 9690,
    style: "High",
    colors: ["Cream", "Black"],
    sizes: ["6", "7", "9", "10", "11", "12"],
    image: "5.png",
    badge: "Studio Edit",
    tint: "linear-gradient(135deg, rgba(248, 168, 201, 0.28), rgba(255, 248, 242, 0.2), rgba(245, 245, 220, 0.32))",
  },
  {
    id: 6,
    name: "Velvet Replay Low",
    price: 7790,
    style: "Low",
    colors: ["Cream", "Black"],
    sizes: ["5", "6", "8", "9", "10", "11", "12"],
    image: "6.png",
    badge: "Archive",
    tint: "linear-gradient(135deg, rgba(245, 245, 220, 0.24), rgba(10, 10, 10, 0.08), rgba(248, 168, 201, 0.22))",
  },
  {
    id: 7,
    name: "Neon Afterglow High",
    price: 10490,
    style: "High",
    colors: ["Pink", "Cream"],
    sizes: ["6", "7", "8", "10", "11", "12", "13"],
    image: "7.png",
    badge: "Rare Pair",
    tint: "linear-gradient(135deg, rgba(248, 168, 201, 0.36), rgba(10, 10, 10, 0.12), transparent)",
  },
  {
    id: 8,
    name: "Cream Room Low",
    price: 7190,
    style: "Low",
    colors: ["Cream"],
    sizes: ["5", "6", "7", "8", "9", "10", "11", "12", "13"],
    image: "8.png",
    badge: "Easy Fit",
    tint: "linear-gradient(135deg, rgba(255, 253, 244, 0.35), rgba(248, 168, 201, 0.1), rgba(245, 245, 220, 0.3))",
  },
  {
    id: 9,
    name: "Cassette Crush Hoodie",
    price: 5490,
    style: "Hoodie",
    colors: ["Cream", "Pink"],
    sizes: ["S", "M", "L", "XL"],
    image: "CASSETTE CRUSH HOODIE.png",
    badge: "New Apparel",
    frame: "wide",
    tint: "linear-gradient(135deg, rgba(255, 253, 244, 0.46), rgba(248, 168, 201, 0.26), rgba(245, 245, 220, 0.2))",
  },
  {
    id: 10,
    name: "Lush Life Core Hoodie",
    price: 5690,
    style: "Hoodie",
    colors: ["Black", "Pink"],
    sizes: ["S", "M", "L", "XL"],
    image: "LUSH LIFE CORE HOODIE.png",
    badge: "Fresh Drop",
    frame: "wide",
    tint: "linear-gradient(135deg, rgba(10, 10, 10, 0.22), rgba(248, 168, 201, 0.28), transparent)",
  },
  {
    id: 11,
    name: "Midnight Chorus Varsity",
    price: 8990,
    style: "Varsity",
    colors: ["Black", "Cream"],
    sizes: ["S", "M", "L", "XL"],
    image: "MIDNIGHT CHORUS VARSITY.png",
    badge: "Collector Cut",
    frame: "wide",
    tint: "linear-gradient(135deg, rgba(10, 10, 10, 0.26), rgba(245, 245, 220, 0.22), rgba(255, 255, 255, 0.1))",
  },
  {
    id: 12,
    name: "Neon Afterglow Varsity",
    price: 9190,
    style: "Varsity",
    colors: ["Pink", "Black"],
    sizes: ["S", "M", "L", "XL"],
    image: "NEON AFTERGLOW VARSITY.png",
    badge: "Spotlight",
    frame: "wide",
    tint: "linear-gradient(135deg, rgba(248, 168, 201, 0.34), rgba(10, 10, 10, 0.16), transparent)",
  },
  {
    id: 13,
    name: "Doodle Cap",
    price: 2490,
    style: "Cap",
    colors: ["Cream", "Pink", "Black"],
    sizes: ["Adjustable"],
    image: "DOODLE CAP.png",
    badge: "Accessory",
    frame: "cap",
    tint: "linear-gradient(135deg, rgba(255, 253, 244, 0.42), rgba(248, 168, 201, 0.2), rgba(245, 245, 220, 0.22))",
  },
  {
    id: 14,
    name: "Minimal ZL Cap",
    price: 2490,
    style: "Cap",
    colors: ["Black", "Pink"],
    sizes: ["Adjustable"],
    image: "MINIMAL ZL CAP.png",
    badge: "Accessory",
    frame: "cap",
    tint: "linear-gradient(135deg, rgba(10, 10, 10, 0.22), rgba(248, 168, 201, 0.22), transparent)",
  },
];

const socialTiles = [
  {
    label: "Mirror pic chaos",
    image: "mirror.png",
    position: "45% center",
    accent: "linear-gradient(135deg, rgba(248, 168, 201, 0.28), transparent)",
  },
  {
    label: "Glitter parking lot",
    image: "ChatGPT Image Apr 29, 2026, 09_18_58 PM.png",
    position: "center center",
    accent: "linear-gradient(135deg, rgba(10, 10, 10, 0.18), rgba(248, 168, 201, 0.16))",
  },
  {
    label: "2AM voice notes",
    image: "2am.png",
    position: "center 24%",
    accent: "linear-gradient(135deg, rgba(245, 245, 220, 0.18), rgba(248, 168, 201, 0.26))",
  },
  {
    label: "Blurred and honest",
    image: "blur.png",
    position: "center 28%",
    accent: "linear-gradient(135deg, rgba(248, 168, 201, 0.18), rgba(10, 10, 10, 0.18))",
  },
  {
    label: "Lip gloss on laces",
    image: "ChatGPT Image Apr 29, 2026, 09_22_16 PM.png",
    position: "center center",
    accent: "linear-gradient(135deg, rgba(255, 248, 242, 0.12), rgba(248, 168, 201, 0.24))",
  },
  {
    label: "Replay-worthy mess",
    image: "ChatGPT Image Apr 29, 2026, 09_33_47 PM.png",
    position: "center center",
    accent: "linear-gradient(135deg, rgba(10, 10, 10, 0.14), rgba(245, 245, 220, 0.2))",
  },
];

const sizeOrder = ["5", "6", "7", "8", "9", "10", "11", "12", "13", "S", "M", "L", "XL", "Adjustable"];
const sizes = sizeOrder.filter((size) => products.some((product) => product.sizes.includes(size)));
const colors = ["Pink", "Black", "Cream"];
const styles = ["All", ...new Set(products.map((product) => product.style))];
const swatches = [
  { name: "Pastel Pink", value: "#f8a8c9", key: "pink" },
  { name: "Midnight Black", value: "#0a0a0a", key: "black" },
  { name: "Cream", value: "#f5f5dc", key: "cream" },
];
const rupeeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const customizerPreviewImages = {
  pink: {
    plain: "pink.png",
    hearts: "pink heart.png",
    stars: "pink star.png",
    both: "pink star heart.png",
  },
  black: {
    plain: "black.png",
    hearts: "black heart.png",
    stars: "black star.png",
    both: "black star heart.png",
  },
  cream: {
    plain: "cream.png",
    hearts: "cream heart.png",
    stars: "cream star.png",
    both: "cream star heart.png",
  },
};
const styleCueContent = {
  plain: {
    pink: {
      title: "Clean sugar rush.",
      note: "Soft pink base, no charms, all attitude in the silhouette.",
    },
    black: {
      title: "Midnight minimal.",
      note: "Dark base, quiet details, built like the afterparty never ended.",
    },
    cream: {
      title: "Polaroid calm.",
      note: "Cream tones and empty space make the scribbles feel more intentional.",
    },
  },
  stars: {
    pink: {
      title: "Pop static on full blast.",
      note: "Star charms keep the pink pair playful, loud, and camera-roll ready.",
    },
    black: {
      title: "Afterglow with edge.",
      note: "Black plus stars feels sharp, scribbled, and a little bit dangerous.",
    },
    cream: {
      title: "Soft flash, sharp finish.",
      note: "The cream pair gets a brighter lift when the stars start scattering.",
    },
  },
  hearts: {
    pink: {
      title: "Glossy crush energy.",
      note: "Hearts pull the pink pair toward something sweeter without losing bite.",
    },
    black: {
      title: "Low light, loud heart.",
      note: "The black base keeps the heart details moody instead of delicate.",
    },
    cream: {
      title: "Love note in cream.",
      note: "Hearts on the cream pair feel handwritten, nostalgic, and a little messy.",
    },
  },
  both: {
    pink: {
      title: "Main character overload.",
      note: "Stars and hearts together push the pink pair straight into chorus-hook territory.",
    },
    black: {
      title: "Chaos, but styled.",
      note: "Both charms on black gives you the most contrast and the most attitude.",
    },
    cream: {
      title: "Memory blur perfection.",
      note: "Cream with both charms feels scrapbooked, warm, and impossible to fake.",
    },
  },
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const CART_STORAGE_KEY = "zlxc-cart";
const THEME_STORAGE_KEY = "zlxc-theme";
const themeColors = {
  light: "#f5f5dc",
  dark: "#121016",
};

const state = {
  cartItems: [],
  nextCartItemId: 1,
  filters: {
    sizes: [],
    colors: [],
    style: "All",
    sort: "featured",
  },
  customizer: {
    color: swatches[0],
    stickers: {
      stars: true,
      hearts: false,
    },
  },
};

const productGrid = document.getElementById("product-grid");
const cartCount = document.getElementById("cart-count");
const productCount = document.getElementById("product-count");
const sizeFilters = document.getElementById("size-filters");
const colorFilters = document.getElementById("color-filters");
const styleFilters = document.getElementById("style-filters");
const sortSelect = document.getElementById("sort-select");
const resetFilters = document.getElementById("reset-filters");
const socialGrid = document.getElementById("social-grid");
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
const themeToggle = document.getElementById("theme-toggle");
const colorSwatches = document.getElementById("color-swatches");
const stickerToggles = document.getElementById("sticker-toggles");
const previewCard = document.getElementById("preview-card");
const previewShoeImage = document.getElementById("preview-shoe-image");
const baseToneLabel = document.getElementById("base-tone-label");
const charmsLabel = document.getElementById("charms-label");
const styleCopy = document.getElementById("style-copy");
const styleNote = document.getElementById("style-note");
const customAddToCart = document.getElementById("custom-add-to-cart");
const generatePair = document.getElementById("generate-pair");
const newsletterForm = document.getElementById("newsletter-form");
const pageLoader = document.getElementById("page-loader");
const cartModal = document.getElementById("cart-modal");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartClose = document.getElementById("cart-close");
const checkoutButton = document.getElementById("checkout-button");
const cartOpeners = document.querySelectorAll("[data-open-cart]");
const cartClosers = document.querySelectorAll("[data-close-cart]");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const themeLogos = document.querySelectorAll("[data-theme-logo]");

function normalizeCartItem(item) {
  return {
    id: item.id,
    title: item.title,
    meta: item.meta,
    price: Number(item.price) || 0,
    image: item.image,
    imageAlt: item.imageAlt,
    priceLabel: item.priceLabel || null,
  };
}

function loadCartState() {
  try {
    const storedCartState = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCartState) {
      return;
    }

    const parsedCartState = JSON.parse(storedCartState);
    const cartItems = Array.isArray(parsedCartState.cartItems)
      ? parsedCartState.cartItems.map(normalizeCartItem)
      : [];
    const nextCartItemId =
      typeof parsedCartState.nextCartItemId === "number" && parsedCartState.nextCartItemId > 0
        ? parsedCartState.nextCartItemId
        : cartItems.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

    state.cartItems = cartItems;
    state.nextCartItemId = nextCartItemId;
  } catch (error) {
    console.warn("Unable to load cart state.", error);
  }
}

function saveCartState() {
  try {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({
        cartItems: state.cartItems,
        nextCartItemId: state.nextCartItemId,
      }),
    );
  } catch (error) {
    console.warn("Unable to save cart state.", error);
  }
}

function refreshCartFromStorage() {
  loadCartState();
  updateCartCount();
  renderCart();
}

function loadThemePreference() {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return storedTheme === "dark" ? "dark" : "light";
  } catch (error) {
    console.warn("Unable to load theme preference.", error);
    return "light";
  }
}

function syncThemeToggle(theme) {
  if (!themeToggle) {
    return;
  }

  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  const value = themeToggle.querySelector(".theme-toggle-value");
  if (value) {
    value.textContent = theme === "dark" ? "Light" : "Dark";
  }
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", themeColors[theme]);
  }
  themeLogos.forEach((logo) => {
    const source = theme === "dark" ? logo.dataset.darkSrc : logo.dataset.lightSrc;
    if (source) {
      logo.src = source;
    }
  });
  syncThemeToggle(theme);
}

function formatProductCount(count) {
  return `${count} ${count === 1 ? "item" : "items"} in rotation`;
}

function formatSizeSummary(sizes) {
  if (sizes.length === 1) {
    return sizes[0];
  }

  return `${sizes[0]}-${sizes[sizes.length - 1]}`;
}

function getProductMeta(product) {
  return `${product.style} / ${product.colors.join(" / ")}`;
}

function closeMobileNav() {
  if (!navbar || !navToggle) {
    return;
  }

  navbar.classList.remove("menu-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation menu");
}

function openMobileNav() {
  if (!navbar || !navToggle) {
    return;
  }

  navbar.classList.add("menu-open");
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Close navigation menu");
}

function getCustomPairImage() {
  return encodeURI(getCustomizerPreviewSource());
}

function getCustomizerCombinationKey() {
  if (state.customizer.stickers.stars && state.customizer.stickers.hearts) {
    return "both";
  }

  if (state.customizer.stickers.stars) {
    return "stars";
  }

  if (state.customizer.stickers.hearts) {
    return "hearts";
  }

  return "plain";
}

function getCustomizerPreviewSource() {
  const colorImages = customizerPreviewImages[state.customizer.color.key];
  const combinationKey = getCustomizerCombinationKey();
  return colorImages[combinationKey];
}

function getCustomPairPrice() {
  const combinationKey = getCustomizerCombinationKey();
  switch (combinationKey) {
    case "both":
      return 9000;
    case "stars":
    case "hearts":
      return 8500;
    default:
      return 8000;
  }
}

function getCustomCharmsLabel() {
  const labels = [];
  if (state.customizer.stickers.stars) {
    labels.push("Stars");
  }
  if (state.customizer.stickers.hearts) {
    labels.push("Hearts");
  }
  return labels.join(" + ") || "None";
}

function renderFilterButtons() {
  sizeFilters.innerHTML = sizes
    .map(
      (size) => `
        <button
          class="filter-chip ${state.filters.sizes.includes(size) ? "is-active" : ""}"
          data-size="${size}"
          aria-pressed="${state.filters.sizes.includes(size)}"
          type="button"
        >
          ${size}
        </button>
      `,
    )
    .join("");

  colorFilters.innerHTML = colors
    .map(
      (color) => `
        <button
          class="filter-chip ${state.filters.colors.includes(color) ? "is-active" : ""}"
          data-color="${color}"
          aria-pressed="${state.filters.colors.includes(color)}"
          type="button"
        >
          ${color}
        </button>
      `,
    )
    .join("");

  styleFilters.innerHTML = styles
    .map(
      (style) => `
        <button
          class="style-button ${state.filters.style === style ? "is-active" : ""}"
          data-style="${style}"
          aria-pressed="${state.filters.style === style}"
          type="button"
        >
          ${style === "All" ? "All Products" : style}
        </button>
      `,
    )
    .join("");
}

function getFilteredProducts() {
  const filteredProducts = products.filter((product) => {
    const matchesSize =
      state.filters.sizes.length === 0 || state.filters.sizes.some((size) => product.sizes.includes(size));
    const matchesColor =
      state.filters.colors.length === 0 ||
      state.filters.colors.some((color) => product.colors.includes(color));
    const matchesStyle = state.filters.style === "All" || product.style === state.filters.style;

    return matchesSize && matchesColor && matchesStyle;
  });

  switch (state.filters.sort) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "name":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      break;
  }

  return filteredProducts;
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  productCount.textContent = formatProductCount(filteredProducts.length);

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state glass-card reveal">
        <p class="eyebrow">No Matches</p>
        <p class="section-copy">Try resetting the filters to bring the full catalog back.</p>
      </div>
    `;
    observeReveals();
    return;
  }

  productGrid.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="product-card reveal" data-product-card>
          <div class="product-tint" style="background:${product.tint}"></div>
          <div class="product-media ${product.frame ? `product-media-${product.frame}` : ""}">
            <span class="product-badge">${product.badge}</span>
            <img
              src="${encodeURI(product.image)}"
              alt="${product.name}"
              width="330"
              height="336"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div class="product-body">
            <div class="product-head">
              <div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-meta">${getProductMeta(product)}</p>
              </div>
              <p class="product-price">${rupeeFormatter.format(product.price)}</p>
            </div>

            <button class="button button-dark product-add" data-add-to-cart="${product.id}" type="button">
              Add to Cart
            </button>
          </div>
        </article>
      `,
    )
    .join("");

  observeReveals();
}

function renderSocialTiles() {
  socialGrid.innerHTML = socialTiles
    .map(
      (tile, index) => `
        <article class="social-tile reveal">
          <img
            src="${encodeURI(tile.image)}"
            alt="${tile.label}"
            width="330"
            height="336"
            loading="lazy"
            decoding="async"
            style="object-position:${tile.position}"
          />
          <div class="social-gradient" style="background:${tile.accent}"></div>
          <div class="social-fade"></div>
          <div class="social-content">
            <p class="eyebrow eyebrow-pink">Frame ${index + 1}</p>
            <p>${tile.label}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function updateCartCount() {
  cartCount.textContent = String(state.cartItems.length).padStart(2, "0");
}

function formatCartItemPrice(item) {
  return item.priceLabel || rupeeFormatter.format(item.price);
}

function renderCart() {
  if (state.cartItems.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty glass-card">
        <p class="eyebrow">Nothing Yet</p>
        <p class="section-copy">Add a product from the catalog or customizer and it will show up here.</p>
      </div>
    `;
    cartTotal.textContent = rupeeFormatter.format(0);
    return;
  }

  cartItems.innerHTML = state.cartItems
    .map(
      (item) => `
        <article class="cart-item">
          <img
            class="cart-item-image"
            src="${item.image}"
            alt="${item.imageAlt}"
            width="112"
            height="112"
            loading="lazy"
            decoding="async"
          />
          <div class="cart-item-copy">
            <p class="cart-item-title">${item.title}</p>
            <p class="cart-item-meta">${item.meta}</p>
          </div>
          <p class="cart-item-price">${formatCartItemPrice(item)}</p>
        </article>
      `,
    )
    .join("");

  const total = state.cartItems.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = rupeeFormatter.format(total);
}

function addCartItem(item) {
  state.cartItems.push(normalizeCartItem({
    id: state.nextCartItemId,
    ...item,
  }));
  state.nextCartItemId += 1;
  saveCartState();
  updateCartCount();
  renderCart();
}

function openCart() {
  renderCart();
  cartModal.classList.remove("hidden");
  document.body.classList.add("cart-open");
  cartModal.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartModal.classList.add("hidden");
  document.body.classList.remove("cart-open");
  cartModal.setAttribute("aria-hidden", "true");
}

function triggerButtonFeedback(button, idleLabel, activeLabel) {
  button.classList.remove("is-added");
  button.disabled = true;
  void button.offsetWidth;
  button.classList.add("is-added");
  button.textContent = activeLabel;

  window.setTimeout(() => {
    button.textContent = idleLabel;
    button.classList.remove("is-added");
    button.disabled = false;
  }, 1200);
}

function attachFilterEvents() {
  sizeFilters.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target ? target.closest("[data-size]") : null;
    if (!button) {
      return;
    }

    const size = button.dataset.size;
    const exists = state.filters.sizes.includes(size);
    state.filters.sizes = exists
      ? state.filters.sizes.filter((item) => item !== size)
      : [...state.filters.sizes, size];

    renderFilterButtons();
    renderProducts();
  });

  colorFilters.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target ? target.closest("[data-color]") : null;
    if (!button) {
      return;
    }

    const color = button.dataset.color;
    const exists = state.filters.colors.includes(color);
    state.filters.colors = exists
      ? state.filters.colors.filter((item) => item !== color)
      : [...state.filters.colors, color];

    renderFilterButtons();
    renderProducts();
  });

  styleFilters.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target ? target.closest("[data-style]") : null;
    if (!button) {
      return;
    }

    state.filters.style = button.dataset.style;
    renderFilterButtons();
    renderProducts();
  });

  sortSelect.addEventListener("change", (event) => {
    state.filters.sort = event.target.value;
    renderProducts();
  });

  resetFilters.addEventListener("click", () => {
    state.filters.sizes = [];
    state.filters.colors = [];
    state.filters.style = "All";
    state.filters.sort = "featured";
    sortSelect.value = "featured";
    renderFilterButtons();
    renderProducts();
  });
}

function resetCardTransform(card) {
  if (card) {
    card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  }
}

function setupProductGridEvents() {
  let activeCard = null;

  productGrid.addEventListener("pointermove", (event) => {
    if (prefersReducedMotion) {
      return;
    }

    const target = event.target instanceof Element ? event.target : null;
    const card = target ? target.closest("[data-product-card]") : null;
    if (!card) {
      return;
    }

    if (activeCard && activeCard !== card) {
      resetCardTransform(activeCard);
    }

    activeCard = card;
    const bounds = card.getBoundingClientRect();
    const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -10;
    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;

    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  productGrid.addEventListener("pointerout", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const card = target ? target.closest("[data-product-card]") : null;
    if (!card) {
      return;
    }

    const nextTarget = event.relatedTarget;
    if (nextTarget && card.contains(nextTarget)) {
      return;
    }

    resetCardTransform(card);
    if (activeCard === card) {
      activeCard = null;
    }
  });

  productGrid.addEventListener("pointerleave", () => {
    resetCardTransform(activeCard);
    activeCard = null;
  });

  productGrid.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target ? target.closest("[data-add-to-cart]") : null;
    if (!button) {
      return;
    }

    const productId = Number(button.dataset.addToCart);
    const product = products.find((item) => item.id === productId);
    if (!product) {
      return;
    }

    addCartItem({
      title: product.name,
      meta: `${getProductMeta(product)} / Size ${formatSizeSummary(product.sizes)}`,
      price: product.price,
      image: encodeURI(product.image),
      imageAlt: product.name,
    });
    triggerButtonFeedback(button, "Add to Cart", "Added");
  });
}

function renderCustomizerControls() {
  colorSwatches.innerHTML = swatches
    .map(
      (swatch) => `
        <button
          class="swatch-button ${state.customizer.color.value === swatch.value ? "is-active" : ""}"
          data-swatch="${swatch.value}"
          aria-pressed="${state.customizer.color.value === swatch.value}"
          type="button"
        >
          <span class="swatch-dot" style="background:${swatch.value}"></span>
          <span>${swatch.name}</span>
        </button>
      `,
    )
    .join("");

  const toggles = [
    { key: "stars", label: "Stars" },
    { key: "hearts", label: "Hearts" },
  ];

  stickerToggles.innerHTML = toggles
    .map(
      (toggle) => `
        <button
          class="toggle-button ${state.customizer.stickers[toggle.key] ? "is-active" : ""}"
          data-sticker="${toggle.key}"
          aria-pressed="${state.customizer.stickers[toggle.key]}"
          type="button"
        >
          ${toggle.label}
        </button>
      `,
    )
    .join("");
}

function updateCustomizerPreview() {
  baseToneLabel.textContent = state.customizer.color.name;

  const enabled = [];
  if (state.customizer.stickers.stars) {
    enabled.push("Stars");
  }
  if (state.customizer.stickers.hearts) {
    enabled.push("Hearts");
  }
  charmsLabel.textContent = getCustomCharmsLabel();

  const previewSource = getCustomizerPreviewSource();
  previewShoeImage.src = encodeURI(previewSource);
  previewShoeImage.alt = `${state.customizer.color.name} shoe preview${
    enabled.length ? ` with ${enabled.join(" and ").toLowerCase()} charms` : " with no charms"
  }`;

  const combinationKey = getCustomizerCombinationKey();
  const cue = styleCueContent[combinationKey][state.customizer.color.key];
  styleCopy.textContent = cue.title;
  styleNote.textContent = cue.note;
}

function attachCustomizerEvents() {
  colorSwatches.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target ? target.closest("[data-swatch]") : null;
    if (!button) {
      return;
    }

    const swatch = swatches.find((item) => item.value === button.dataset.swatch);
    if (!swatch) {
      return;
    }

    state.customizer.color = swatch;
    renderCustomizerControls();
    updateCustomizerPreview();
  });

  stickerToggles.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target ? target.closest("[data-sticker]") : null;
    if (!button) {
      return;
    }

    const key = button.dataset.sticker;
    state.customizer.stickers[key] = !state.customizer.stickers[key];
    renderCustomizerControls();
    updateCustomizerPreview();
  });

  generatePair.addEventListener("click", () => {
    if (prefersReducedMotion) {
      return;
    }

    previewCard.classList.remove("is-generated");
    void previewCard.offsetWidth;
    previewCard.classList.add("is-generated");
  });

  customAddToCart.addEventListener("click", () => {
    addCartItem({
      title: `${state.customizer.color.name} Custom Pair`,
      meta: `Custom build / Charms: ${getCustomCharmsLabel()}`,
      price: getCustomPairPrice(),
      image: getCustomPairImage(),
      imageAlt: `${state.customizer.color.name} custom shoe`,
    });
    triggerButtonFeedback(customAddToCart, "Add Custom Pair", "Custom Pair Added");
  });
}

function setupMobileNav() {
  if (!navToggle || !navLinks || !navbar) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.contains("menu-open");
    if (isOpen) {
      closeMobileNav();
      return;
    }

    openMobileNav();
  });

  navLinks.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("a") : null;
    if (target && window.innerWidth <= 820) {
      closeMobileNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      closeMobileNav();
    }
  });
}

let revealObserver = null;

function setupRevealObserver() {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );
}

function observeReveals() {
  if (!revealObserver) {
    return;
  }

  document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
    revealObserver.observe(element);
  });
}

function setupParallax() {
  if (prefersReducedMotion) {
    return;
  }

  const heroSection = document.getElementById("home");
  const items = document.querySelectorAll(".parallax");
  if (!heroSection || items.length === 0) {
    return;
  }

  let frameId = 0;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  const render = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    items.forEach((item) => {
      const speedX = Number(item.dataset.speedX || 0);
      const speedY = Number(item.dataset.speedY || 0);
      const rotate = Number(item.dataset.rotate || 0);
      item.style.transform = `translate3d(${currentX * speedX}px, ${currentY * speedY}px, 0) rotate(${currentX * rotate}deg)`;
    });

    if (
      Math.abs(targetX - currentX) > 0.2 ||
      Math.abs(targetY - currentY) > 0.2 ||
      Math.abs(currentX) > 0.2 ||
      Math.abs(currentY) > 0.2
    ) {
      frameId = window.requestAnimationFrame(render);
      return;
    }

    frameId = 0;
  };

  const requestRender = () => {
    if (frameId === 0) {
      frameId = window.requestAnimationFrame(render);
    }
  };

  heroSection.addEventListener("pointermove", (event) => {
    const bounds = heroSection.getBoundingClientRect();
    const pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
    targetX = pointerX * 18;
    targetY = pointerY * 14;
    requestRender();
  });

  heroSection.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    requestRender();
  });

  requestRender();
}

function setupNavbarState() {
  let ticking = false;

  const updateNavbar = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
    ticking = false;
  };

  updateNavbar();

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavbar);
      }
    },
    { passive: true },
  );
}

function setupNewsletterForm() {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const button = newsletterForm.querySelector("button");
    button.disabled = true;
    button.textContent = "Joined";
    newsletterForm.reset();

    window.setTimeout(() => {
      button.textContent = "Join";
      button.disabled = false;
    }, 1400);
  });
}

function setupCart() {
  cartOpeners.forEach((opener) => {
    opener.addEventListener("click", (event) => {
      event.preventDefault();
      openCart();
    });
  });

  cartClosers.forEach((closer) => {
    closer.addEventListener("click", closeCart);
  });

  cartClose.addEventListener("click", closeCart);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navbar.classList.contains("menu-open")) {
      closeMobileNav();
    }

    if (event.key === "Escape" && !cartModal.classList.contains("hidden")) {
      closeCart();
    }
  });

  checkoutButton.addEventListener("click", () => {
    triggerButtonFeedback(checkoutButton, "Checkout", "Checkout Soon");
  });
}

function setupLoader() {
  const hideLoader = () => {
    if (!pageLoader) {
      return;
    }

    window.setTimeout(() => {
      pageLoader.classList.add("is-hidden");
      document.body.classList.remove("is-loading");
    }, 450);
  };

  if (document.readyState === "complete") {
    hideLoader();
    return;
  }

  window.addEventListener("load", hideLoader, { once: true });
}

function setupStorageSync() {
  window.addEventListener("pageshow", () => {
    refreshCartFromStorage();
    applyTheme(loadThemePreference());
  });

  window.addEventListener("storage", (event) => {
    if (event.key === CART_STORAGE_KEY) {
      refreshCartFromStorage();
    }

    if (event.key === THEME_STORAGE_KEY) {
      applyTheme(loadThemePreference());
    }
  });
}

function setupThemeToggle() {
  if (!themeToggle) {
    return;
  }

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.warn("Unable to save theme preference.", error);
    }
  });
}

function init() {
  loadCartState();
  applyTheme(loadThemePreference());
  renderFilterButtons();
  renderProducts();
  renderSocialTiles();
  renderCustomizerControls();
  updateCustomizerPreview();
  updateCartCount();
  renderCart();
  attachFilterEvents();
  setupProductGridEvents();
  attachCustomizerEvents();
  setupRevealObserver();
  observeReveals();
  setupParallax();
  setupNavbarState();
  setupMobileNav();
  setupNewsletterForm();
  setupCart();
  setupStorageSync();
  setupThemeToggle();
  setupLoader();
}

init();
