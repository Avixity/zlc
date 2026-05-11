const promoCodeForm = document.getElementById("promo-code-form");
const promoCodeInput = document.getElementById("promo-code-input");
const promoResult = document.getElementById("promo-result");
const promoResultCopy = document.getElementById("promo-result-copy");
const promoResultMedia = document.getElementById("promo-result-media");
const promoResultImage = document.getElementById("promo-result-image");
const themeToggle = document.getElementById("theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const themeLogos = document.querySelectorAll("[data-theme-logo]");

const firstPromoCode = "X7QK29LMV4PZ8R";
const secondPromoCode = "N3WT8YQPL6XK2F";
const CART_STORAGE_KEY = "zlxc-cart";
const THEME_STORAGE_KEY = "zlxc-theme";
const REDEEMED_CODES_STORAGE_KEY = "zlxc-redeemed-codes";
const themeColors = {
  light: "#f5f5dc",
  dark: "#121016",
};
const validPromoCodes = new Set([
  firstPromoCode,
  secondPromoCode,
  "ZV91MC7RPK4LXA",
  "H2QX8VTL93MNWF",
  "BR7PK4XZL9QY2M",
]);

const ticketPrize = {
  eyebrow: "Tour Unlock!",
  title: "You won Zara Larsson concert tickets!",
  description: "Your concert tickets have been added to your cart for FREE!",
  image: "ticket.png",
  alt: "Zara Larsson concert ticket prize",
  cartTitle: "Zara Larsson Concert Tickets",
  cartMeta: "Promo reward / Tour pass",
};

const goodieBoxPrize = {
  eyebrow: "VIP Unlock!",
  title: "You won the Zara Larsson x Converse goodie box!",
  description: "Your VIP goodie box has been added to your cart for FREE!",
  image: "goodie box.png",
  alt: "Zara Larsson x Converse goodie box prize",
  cartTitle: "Zara Larsson x Converse Goodie Box",
  cartMeta: "Promo reward / VIP exclusive",
};

const catalogPrizes = [
  {
    eyebrow: "Catalog Prize!",
    title: "You won the Cassette Crush Hoodie!",
    description: "The Cassette Crush Hoodie has been added to your cart for FREE!",
    image: "CASSETTE CRUSH HOODIE.png",
    alt: "Cassette Crush Hoodie prize",
    cartTitle: "Cassette Crush Hoodie",
    cartMeta: "Promo reward / Catalog win",
  },
  {
    eyebrow: "Catalog Prize!",
    title: "You won the Neon Afterglow Varsity!",
    description: "The Neon Afterglow Varsity has been added to your cart for FREE!",
    image: "NEON AFTERGLOW VARSITY.png",
    alt: "Neon Afterglow Varsity prize",
    cartTitle: "Neon Afterglow Varsity",
    cartMeta: "Promo reward / Catalog win",
  },
  {
    eyebrow: "Catalog Prize!",
    title: "You won the Minimal ZL Cap!",
    description: "The Minimal ZL Cap has been added to your cart for FREE!",
    image: "MINIMAL ZL CAP.png",
    alt: "Minimal ZL Cap prize",
    cartTitle: "Minimal ZL Cap",
    cartMeta: "Promo reward / Catalog win",
  },
  {
    eyebrow: "Catalog Prize!",
    title: "You won the Lush Life Core Hoodie!",
    description: "The Lush Life Core Hoodie has been added to your cart for FREE!",
    image: "LUSH LIFE CORE HOODIE.png",
    alt: "Lush Life Core Hoodie prize",
    cartTitle: "Lush Life Core Hoodie",
    cartMeta: "Promo reward / Catalog win",
  },
  {
    eyebrow: "Catalog Prize!",
    title: "You won the Doodle Cap!",
    description: "The Doodle Cap has been added to your cart for FREE!",
    image: "DOODLE CAP.png",
    alt: "Doodle Cap prize",
    cartTitle: "Doodle Cap",
    cartMeta: "Promo reward / Catalog win",
  },
];

function pickRandomPrize(prizes) {
  return prizes[Math.floor(Math.random() * prizes.length)];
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

function loadThemePreference() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch (error) {
    console.warn("Unable to load theme preference.", error);
    return "light";
  }
}

function applyTheme(theme = loadThemePreference()) {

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

function loadCartState() {
  try {
    const storedCartState = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCartState) {
      return {
        cartItems: [],
        nextCartItemId: 1,
      };
    }

    const parsedCartState = JSON.parse(storedCartState);
    const cartItems = Array.isArray(parsedCartState.cartItems) ? parsedCartState.cartItems : [];
    const nextCartItemId =
      typeof parsedCartState.nextCartItemId === "number" && parsedCartState.nextCartItemId > 0
        ? parsedCartState.nextCartItemId
        : cartItems.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

    return {
      cartItems,
      nextCartItemId,
    };
  } catch (error) {
    console.warn("Unable to load cart state.", error);
    return {
      cartItems: [],
      nextCartItemId: 1,
    };
  }
}

function addPrizeToCart(prize) {
  const cartState = loadCartState();
  cartState.cartItems.push({
    id: cartState.nextCartItemId,
    title: prize.cartTitle,
    meta: prize.cartMeta,
    price: 0,
    priceLabel: "FREE",
    image: prize.image,
    imageAlt: prize.alt,
  });
  cartState.nextCartItemId += 1;

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
  } catch (error) {
    console.warn("Unable to save cart state.", error);
  }
}

function loadRedeemedCodes() {
  try {
    const storedCodes = window.localStorage.getItem(REDEEMED_CODES_STORAGE_KEY);
    const parsedCodes = storedCodes ? JSON.parse(storedCodes) : [];
    return new Set(Array.isArray(parsedCodes) ? parsedCodes : []);
  } catch (error) {
    console.warn("Unable to load redeemed codes.", error);
    return new Set();
  }
}

function saveRedeemedCode(code) {
  const redeemedCodes = loadRedeemedCodes();
  redeemedCodes.add(code);

  try {
    window.localStorage.setItem(REDEEMED_CODES_STORAGE_KEY, JSON.stringify([...redeemedCodes]));
  } catch (error) {
    console.warn("Unable to save redeemed codes.", error);
  }
}

function showPrize(prize) {
  promoResult.classList.remove("is-invalid");
  promoResult.classList.add("is-success");
  promoResultCopy.innerHTML = `
    <p class="eyebrow eyebrow-pink">${prize.eyebrow}</p>
    <h2 class="promo-result-title">${prize.title}</h2>
    <p class="promo-result-text">${prize.description}</p>
  `;
  promoResultImage.src = prize.image;
  promoResultImage.alt = prize.alt;
  promoResultMedia.hidden = false;
}

function showInvalidCode() {
  promoResult.classList.remove("is-success");
  promoResult.classList.add("is-invalid");
  promoResultCopy.innerHTML = `
    <p class="eyebrow">Status!</p>
    <h2 class="promo-result-title">Invalid!</h2>
    <p class="promo-result-text">That promo code is not correct. Please try again!</p>
  `;
  promoResultMedia.hidden = true;
  promoResultImage.removeAttribute("src");
  promoResultImage.alt = "";
}

function showRedeemedCode() {
  promoResult.classList.remove("is-success");
  promoResult.classList.add("is-invalid");
  promoResultCopy.innerHTML = `
    <p class="eyebrow">Status!</p>
    <h2 class="promo-result-title">Code Already Used!</h2>
    <p class="promo-result-text">That promo code has already been redeemed and cannot be used again!</p>
  `;
  promoResultMedia.hidden = true;
  promoResultImage.removeAttribute("src");
  promoResultImage.alt = "";
}

applyTheme();

if (themeToggle) {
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

window.addEventListener("pageshow", () => {
  applyTheme();
});

window.addEventListener("storage", (event) => {
  if (event.key === THEME_STORAGE_KEY) {
    applyTheme();
  }
});

promoCodeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const submittedCode = promoCodeInput.value.trim().toUpperCase();

  if (!validPromoCodes.has(submittedCode)) {
    showInvalidCode();
    return;
  }

  if (loadRedeemedCodes().has(submittedCode)) {
    showRedeemedCode();
    return;
  }

  if (submittedCode === firstPromoCode) {
    addPrizeToCart(ticketPrize);
    saveRedeemedCode(submittedCode);
    showPrize(ticketPrize);
    return;
  }

  if (submittedCode === secondPromoCode) {
    addPrizeToCart(goodieBoxPrize);
    saveRedeemedCode(submittedCode);
    showPrize(goodieBoxPrize);
    return;
  }

  const catalogPrize = pickRandomPrize(catalogPrizes);
  addPrizeToCart(catalogPrize);
  saveRedeemedCode(submittedCode);
  showPrize(catalogPrize);
});
