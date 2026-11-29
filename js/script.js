/* ============================================================
   00 — THEME MANAGEMENT
   ============================================================ */

const themeConfig = siteData.theme || {};

const themeToggle = document.querySelector("#theme-toggle");

const themeStorageKey = themeConfig.storageKey || "website-theme";

const allowedThemes = ["light", "dark"];

/*
  قراءة الوضع المحفوظ.
  إذا لم يوجد اختيار سابق، نستخدم الوضع الافتراضي.
*/

function getSavedTheme() {
  // التأكد من أن الوضع الافتراضي صحيح
  const defaultTheme = allowedThemes.includes(themeConfig.default)
    ? themeConfig.default
    : "light";

  // إذا كان التبديل معطلًا، نتجاهل Local Storage
  if (themeConfig.allowToggle === false) {
    return defaultTheme;
  }

  // قراءة الوضع المحفوظ
  try {
    const savedTheme = localStorage.getItem(themeStorageKey);

    if (allowedThemes.includes(savedTheme)) {
      return savedTheme;
    }
  } catch (error) {
    console.warn("Unable to access localStorage:", error);
  }

  return defaultTheme;
}

/*
  تطبيق الوضع على الصفحة.
*/

function applyTheme(theme) {
  if (!allowedThemes.includes(theme)) {
    return;
  }

  document.documentElement.setAttribute("data-theme", theme);

  const isDark = theme === "dark";

  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );

    themeToggle.setAttribute("aria-pressed", String(isDark));

    const icon = themeToggle.querySelector(".theme-toggle-icon");

    if (icon) {
      icon.textContent = isDark ? "☀" : "☾";
    }
  }
}

/*
  تطبيق الوضع المحفوظ عند تحميل الصفحة.
*/

let currentTheme = getSavedTheme();

applyTheme(currentTheme);

/*
  التبديل بين الوضعين.
*/

if (themeToggle && themeConfig.allowToggle !== false) {
  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";

    applyTheme(currentTheme);

    try {
      localStorage.setItem(themeStorageKey, currentTheme);
    } catch (error) {
      console.warn("Unable to save theme preference:", error);
    }
  });
} else if (themeToggle) {
  themeToggle.hidden = true;
}

const sectionDataState = {};

function setMetaContent(selector, value) {
  const element = document.querySelector(selector);

  if (!element) return;

  element.content = typeof value === "string" ? value.trim() : "";
}

// Validate safe links
function isSafeHref(value) {
  if (typeof value !== "string") return false;

  const link = value.trim();

  if (!link || link === "#") return false;

  // Allow valid section anchors only
  if (/^#[a-zA-Z][\w-]*$/.test(link)) {
    return true;
  }

  // Allow relative paths, but reject protocol-relative URLs
  if (link.startsWith("/") && !link.startsWith("//")) {
    return true;
  }

  // Allow only valid HTTP and HTTPS URLs
  try {
    const url = new URL(link);

    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      Boolean(url.hostname.includes("."))
    );
  } catch {
    return false;
  }
}

// Validate email addresses
function isValidEmail(value) {
  if (typeof value !== "string") return false;

  const email = value.trim();

  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/.test(
    email,
  );
}

// Validate phone numbers
function isValidPhone(value) {
  if (typeof value !== "string") return false;

  const phone = value.trim();

  // Reject letters and unsupported characters
  if (!/^\+?[0-9\s()-]+$/.test(phone)) {
    return false;
  }

  const digits = phone.replace(/\D/g, "");

  return digits.length >= 7 && digits.length <= 15;
}

/* ============================================================
   00 — SITE INFORMATION
   ============================================================ */

const siteInfo = siteData.site;

if (siteInfo) {
  // Browser Tab Title
  document.title = siteInfo.title;

  // Website Language
  document.documentElement.lang = siteInfo.language;

  const siteLogo = document.querySelector("#site-logo");

  if (siteLogo) {
    const logoConfig = siteInfo.logo;

    // Default Text Logo
    const fallbackText =
      typeof logoConfig?.text === "string" && logoConfig.text.trim()
        ? logoConfig.text.trim()
        : siteInfo.name || "";

    // Display Text Logo
    function showTextLogo() {
      siteLogo.replaceChildren();
      siteLogo.textContent = fallbackText;
    }

    siteLogo.replaceChildren();

    // Image Logo
    if (logoConfig?.type === "image" && isValidImagePath(logoConfig.image)) {
      const logoImage = document.createElement("img");

      logoImage.alt =
        typeof logoConfig.alt === "string" && logoConfig.alt.trim()
          ? logoConfig.alt.trim()
          : siteInfo.name || "Website Logo";

      logoImage.addEventListener("error", showTextLogo, { once: true });

      logoImage.src = logoConfig.image;

      siteLogo.appendChild(logoImage);
    } else {
      showTextLogo();
    }
  }

  // SEO Description
  setMetaContent("#site-description", siteInfo.description);

  // Open Graph Title
  setMetaContent("#og-title", siteInfo.ogTitle);

  // Open Graph Description
  setMetaContent("#og-description", siteInfo.ogDescription);

  // Open Graph Image
  const ogImage = document.querySelector("#og-image");

  if (
    ogImage &&
    isValidImagePath(siteInfo.ogImage) &&
    isValidImageExtension(siteInfo.ogImage)
  ) {
    try {
      const absoluteImageUrl = new URL(
        siteInfo.ogImage.trim(),
        window.location.href,
      );

      if (
        absoluteImageUrl.protocol === "http:" ||
        absoluteImageUrl.protocol === "https:"
      ) {
        ogImage.content = absoluteImageUrl.href;
      } else {
        ogImage.removeAttribute("content");
      }
    } catch {
      ogImage.removeAttribute("content");
    }
  } else if (ogImage) {
    ogImage.removeAttribute("content");
  }
}

/* ============================================================
   THEME BRAND COLORS
   ============================================================ */

function applyBrandColors() {
  const colors = siteData.theme?.colors;

  if (!colors) return;

  const root = document.documentElement;

  const colorMap = {
    primary: "--color-primary",
    primaryDark: "--color-primary-dark",
    primaryLight: "--color-primary-light",

    secondary: "--color-secondary",
    secondaryLight: "--color-secondary-light",
  };

  Object.entries(colorMap).forEach(([key, variable]) => {
    const value = colors[key];

    if (typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)) {
      root.style.setProperty(variable, value);
    }
  });
}

applyBrandColors();

/* ============================================================
   THEME TYPOGRAPHY
   ============================================================ */

function applyTypography() {
  const typography = siteData.theme?.typography;

  if (!typography) return;

  const root = document.documentElement;

  if (
    typeof typography.fontFamily === "string" &&
    typography.fontFamily.trim()
  ) {
    root.style.setProperty("--font-primary", typography.fontFamily.trim());
  }

  if (
    typeof typography.baseFontSize === "string" &&
    /^\d+(\.\d+)?(px|rem)$/.test(typography.baseFontSize)
  ) {
    root.style.setProperty("--font-size-base", typography.baseFontSize);
  }

  if (
    typeof typography.lineHeight === "number" &&
    typography.lineHeight >= 1 &&
    typography.lineHeight <= 3
  ) {
    root.style.setProperty("--line-height-base", typography.lineHeight);
  }
}

applyTypography();

/* ============================================================
   01 — SELECTING ELEMENTS
   ============================================================ */

/*
  نحدد هنا العناصر الأساسية التي سنتعامل معها
  في أكثر من جزء داخل الموقع.
*/

const menuToggle = document.querySelector(".menu-toggle");

const mainNav = document.querySelector(".main-nav");

const siteHeader = document.querySelector(".site-header");

const navLinks = document.querySelectorAll(".nav-list a");

/* ============================================================
   02 — MOBILE MENU
   ============================================================ */

/*
  فتح وإغلاق قائمة الـNavigation على الشاشات الصغيرة.
*/

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("menu-open");

    menuToggle.classList.toggle("active");

    const isOpen = mainNav.classList.contains("menu-open");

    /*
      تحديث حالة القائمة بالنسبة
      لأدوات Accessibility.
    */

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    /*
      تحديث النص الذي يظهر لقارئات الشاشة.
    */

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  });
}

/* ============================================================
   03 — CLOSE MOBILE MENU AFTER CLICKING A LINK
   ============================================================ */

/*
  عند الضغط على أي رابط داخل الـNavigation
  نقوم بإغلاق القائمة على الهاتف.
*/

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!mainNav || !menuToggle) {
      return;
    }

    mainNav.classList.remove("menu-open");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

/* ============================================================
   04 — CLOSE MENU WHEN CLICKING OUTSIDE
   ============================================================ */

/*
  إذا ضغط المستخدم خارج الـNavigation
  وخارج زر الـMenu، نقوم بإغلاق القائمة.
*/

document.addEventListener("click", (event) => {
  if (!mainNav || !menuToggle) {
    return;
  }

  const clickedInsideNav = mainNav.contains(event.target);

  const clickedMenuButton = menuToggle.contains(event.target);

  if (!clickedInsideNav && !clickedMenuButton) {
    mainNav.classList.remove("menu-open");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});

/* ============================================================
   IMAGE UTILITIES
   ============================================================ */

function isValidImagePath(path) {
  if (typeof path !== "string" || !path.trim()) {
    return false;
  }

  const normalizedPath = path.trim();

  // Reject unsafe characters and protocol-relative URLs
  if (
    normalizedPath.startsWith("//") ||
    normalizedPath.includes("\\") ||
    /[\u0000-\u001F]/.test(normalizedPath)
  ) {
    return false;
  }

  try {
    const url = new URL(normalizedPath, window.location.href);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidImageExtension(path) {
  if (typeof path !== "string" || !path.trim()) {
    return false;
  }

  const imageExtensions = /\.(jpg|jpeg|png|webp|gif|svg)$/i;

  return imageExtensions.test(path.trim().split("?")[0].split("#")[0]);
}

/* ============================================================
   IMAGE RENDERING
   ============================================================ */

function setImage(element, imageData, loading = "lazy") {
  if (!element) return false;

  const imageContainer = element.closest(".hero-image, .about-image");

  element.removeAttribute("src");
  element.alt = "";

  if (!imageData || !isValidImagePath(imageData.src)) {
    if (imageContainer) {
      imageContainer.hidden = true;
    } else {
      element.hidden = true;
    }

    return false;
  }

  element.hidden = false;

  if (imageContainer) {
    imageContainer.hidden = false;
  }

  element.src = imageData.src.trim();

  element.alt = typeof imageData.alt === "string" ? imageData.alt.trim() : "";

  element.loading = loading;
  element.decoding = "async";

  element.onerror = () => {
    element.removeAttribute("src");

    if (imageContainer) {
      imageContainer.hidden = true;
    } else {
      element.hidden = true;
    }
  };

  return true;
}

/* ============================================================
   05 — HEADER ON SCROLL
   ============================================================ */

/*
  نضيف class "scrolled" إلى الـHeader
  عندما ينزل المستخدم أكثر من 30px.
*/

window.addEventListener("scroll", () => {
  if (!siteHeader) {
    return;
  }

  if (window.scrollY > 30) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }
});
/* ============================================================
   06 — HERO
   ============================================================ */

function renderHero() {
  const content = siteData.hero || {};

  const heroEyebrow = document.querySelector("#hero-eyebrow");
  const heroTitle = document.querySelector("#hero-title");
  const heroDescription = document.querySelector("#hero-description");

  const heroPrimaryButton = document.querySelector("#hero-primary-button");
  const heroSecondaryButton = document.querySelector("#hero-secondary-button");

  const heroImage = document.querySelector("#hero-image");

  // Render text fields independently
  const textFields = [
    [heroEyebrow, content.eyebrow],
    [heroTitle, content.title],
    [heroDescription, content.description],
  ];

  let hasContent = false;

  textFields.forEach(([element, value]) => {
    if (!element) return;

    const text = typeof value === "string" ? value.trim() : "";

    element.textContent = text;
    element.hidden = !text;

    if (text) hasContent = true;
  });

  // Render buttons safely
  function renderButton(element, buttonData) {
    if (!element) return false;

    const text =
      typeof buttonData?.text === "string" ? buttonData.text.trim() : "";

    const link =
      typeof buttonData?.link === "string" ? buttonData.link.trim() : "";

    const isValid = Boolean(text && isSafeHref(link));

    if (isValid) {
      element.textContent = text;
      element.href = link;
      element.hidden = false;
      return true;
    }

    element.textContent = "";
    element.removeAttribute("href");
    element.hidden = true;

    return false;
  }

  const hasPrimaryButton = renderButton(
    heroPrimaryButton,
    content.primaryButton,
  );

  const hasSecondaryButton = renderButton(
    heroSecondaryButton,
    content.secondaryButton,
  );

  if (hasPrimaryButton || hasSecondaryButton) {
    hasContent = true;
  }

  // Hide the buttons wrapper when both buttons are unavailable
  const heroButtons = document.querySelector(".hero-buttons");

  if (heroButtons) {
    heroButtons.hidden = !hasPrimaryButton && !hasSecondaryButton;
  }

  // Render Hero image
  const hasImage = setImage(heroImage, content.image, "eager");

  if (heroImage && hasImage) {
    heroImage.setAttribute("fetchpriority", "high");
    hasContent = true;
  }

  // Update Hero section availability
  sectionDataState.hero = hasContent;
}

renderHero();
/* ============================================================
   07 — ABOUT
   ============================================================ */

function renderAbout() {
  const content = siteData.about || {};
  const aboutContent = content.content || {};

  const aboutEyebrow = document.querySelector("#about-eyebrow");
  const aboutTitle = document.querySelector("#about-title");
  const aboutDescription = document.querySelector("#about-description");

  const aboutImage = document.querySelector("#about-image");

  const aboutContentTitle = document.querySelector("#about-content-title");

  const aboutContentDescription = document.querySelector(
    "#about-content-description",
  );

  const aboutButton = document.querySelector("#about-button");

  let hasContent = false;

  // Render text fields independently
  const textFields = [
    [aboutEyebrow, content.eyebrow],
    [aboutTitle, content.title],
    [aboutDescription, content.description],
    [aboutContentTitle, aboutContent.title],
    [aboutContentDescription, aboutContent.description],
  ];

  textFields.forEach(([element, value]) => {
    if (!element) return;

    const text = typeof value === "string" ? value.trim() : "";

    element.textContent = text;
    element.hidden = !text;

    if (text) hasContent = true;
  });

  // Hide the section heading if it has no content
  const aboutHeading = aboutTitle?.closest(".section-heading");

  if (aboutHeading) {
    const hasHeadingContent = Boolean(
      aboutEyebrow?.textContent.trim() ||
      aboutTitle?.textContent.trim() ||
      aboutDescription?.textContent.trim(),
    );

    aboutHeading.hidden = !hasHeadingContent;
  }

  // Render About image
  const hasImage = setImage(aboutImage, content.image, "lazy");

  if (aboutImage && hasImage) {
    hasContent = true;
  }

  // Render About button
  if (aboutButton) {
    const buttonText =
      typeof content.button?.text === "string"
        ? content.button.text.trim()
        : "";

    const buttonLink =
      typeof content.button?.link === "string"
        ? content.button.link.trim()
        : "";

    const isValidButton = Boolean(buttonText && isSafeHref(buttonLink));

    if (isValidButton) {
      aboutButton.textContent = buttonText;
      aboutButton.href = buttonLink;
      aboutButton.hidden = false;

      hasContent = true;
    } else {
      aboutButton.textContent = "";
      aboutButton.removeAttribute("href");
      aboutButton.hidden = true;
    }
  }

  // Update About section availability
  sectionDataState.about = hasContent;
}

renderAbout();

function setSectionContent(sectionName, content) {
  const fields = ["eyebrow", "title", "description"];

  let hasContent = false;

  fields.forEach((field) => {
    const element = document.getElementById(`${sectionName}-${field}`);

    if (!element) return;

    const value =
      content && typeof content[field] === "string"
        ? content[field].trim()
        : "";

    element.textContent = value;
    element.hidden = value === "";

    if (value !== "") {
      hasContent = true;
    }
  });

  const heading = document
    .getElementById(`${sectionName}-title`)
    ?.closest(".section-heading");

  if (heading) {
    heading.hidden = !hasContent;
  }
}

/* ============================================================
   08 — SERVICES
   ============================================================ */

// =======================================================
// SERVICES SECTION CONTENT
// =======================================================

function renderServicesContent() {
  setSectionContent("services", siteData.servicesContent);
}

/* ============================================================
   SERVICES CARDS
   ============================================================ */

function renderServices() {
  const servicesGrid = document.querySelector("#services-grid");
  const servicesSection = document.querySelector("#services");

  if (!servicesGrid || !servicesSection) return;

  // Clear existing cards before rendering
  servicesGrid.replaceChildren();

  // Safely get services data
  const services = Array.isArray(siteData.services) ? siteData.services : [];

  // Keep only services with valid title and description
  const validServices = services.filter((service) => {
    return (
      service &&
      typeof service.title === "string" &&
      service.title.trim() !== "" &&
      typeof service.description === "string" &&
      service.description.trim() !== ""
    );
  });

  // Hide the section if there are no valid services
  sectionDataState.services = validServices.length > 0;

  // Render valid service cards
  validServices.forEach((service) => {
    const serviceCard = document.createElement("article");

    serviceCard.classList.add("service-card", "reveal");

    // Service Icon (optional)
    if (typeof service.icon === "string" && service.icon.trim() !== "") {
      const serviceIcon = document.createElement("div");

      serviceIcon.classList.add("service-icon");
      serviceIcon.textContent = service.icon;

      serviceCard.appendChild(serviceIcon);
    }

    // Service Title
    const serviceTitle = document.createElement("h3");

    serviceTitle.textContent = service.title.trim();

    // Service Description
    const serviceDescription = document.createElement("p");

    serviceDescription.textContent = service.description.trim();

    // Add elements to the card
    serviceCard.appendChild(serviceTitle);
    serviceCard.appendChild(serviceDescription);

    // Add card to the grid
    servicesGrid.appendChild(serviceCard);
  });
}

// Render services content and cards
renderServicesContent();
renderServices();

/* ============================================================
   09 — PORTFOLIO
   ============================================================ */

// =======================================================
// PORTFOLIO SECTION CONTENT
// =======================================================

function renderPortfolioContent() {
  setSectionContent("portfolio", siteData.portfolioContent);
}

// =======================================================
// PORTFOLIO PROJECTS
// =======================================================

function renderPortfolio() {
  const portfolioGrid = document.querySelector("#portfolio-grid");
  const portfolioSection = document.querySelector("#portfolio");

  if (!portfolioGrid || !portfolioSection) return;

  // Clear existing cards before rendering
  portfolioGrid.replaceChildren();

  // Safely get portfolio data
  const projects = Array.isArray(siteData.portfolio) ? siteData.portfolio : [];

  // Keep only projects with valid title and description
  const validProjects = projects.filter((project) => {
    return (
      project &&
      typeof project.title === "string" &&
      project.title.trim() !== "" &&
      typeof project.description === "string" &&
      project.description.trim() !== ""
    );
  });

  // Update portfolio section visibility
  sectionDataState.portfolio = validProjects.length > 0;

  // Render valid projects
  validProjects.forEach((project) => {
    const portfolioCard = document.createElement("article");

    portfolioCard.classList.add("project-card", "reveal");

    // Project Image (optional)
    if (typeof project.image === "string" && isValidImagePath(project.image)) {
      const projectImage = document.createElement("div");

      projectImage.classList.add("project-image");

      const projectImageElement = document.createElement("img");

      projectImageElement.alt = project.title.trim();

      setImage(projectImageElement, {
        src: project.image,
        alt: project.title.trim(),
      });

      projectImage.appendChild(projectImageElement);
      portfolioCard.appendChild(projectImage);

      // Remove image container if image fails to load
      projectImageElement.addEventListener("error", () => {
        projectImage.remove();
      });
    }

    // Project Content
    const projectContent = document.createElement("div");

    projectContent.classList.add("project-content");

    // Project Category (optional)
    if (
      typeof project.category === "string" &&
      project.category.trim() !== ""
    ) {
      const projectCategory = document.createElement("span");

      projectCategory.classList.add("project-category");
      projectCategory.textContent = project.category.trim();

      projectContent.appendChild(projectCategory);
    }

    // Project Title
    const projectTitle = document.createElement("h3");

    projectTitle.textContent = project.title.trim();

    // Project Description
    const projectDescription = document.createElement("p");

    projectDescription.textContent = project.description.trim();

    projectContent.appendChild(projectTitle);
    projectContent.appendChild(projectDescription);

    // Project Link (optional)
    const projectLinkValue =
      typeof project.link === "string" ? project.link.trim() : "";

    if (isSafeHref(projectLinkValue)) {
      const projectLink = document.createElement("a");

      projectLink.href = projectLinkValue;
      projectLink.classList.add("project-link");
      projectLink.textContent = "View Project";

      // Open external links in a new tab
      if (/^https?:\/\//i.test(projectLinkValue)) {
        projectLink.target = "_blank";
        projectLink.rel = "noopener noreferrer";
      }

      projectContent.appendChild(projectLink);
    }

    portfolioCard.appendChild(projectContent);
    portfolioGrid.appendChild(portfolioCard);
  });
}

// =======================================================
// INITIALIZE PORTFOLIO
// =======================================================

renderPortfolioContent();
renderPortfolio();

/* ============================================================
   10 — TESTIMONIALS
   ============================================================ */

// =======================================================
// TESTIMONIALS SECTION CONTENT
// =======================================================

function renderTestimonialsContent() {
  setSectionContent("testimonials", siteData.testimonialsContent);
}

// =======================================================
// TESTIMONIALS CARDS
// =======================================================
// =======================================================
// TESTIMONIALS CARDS
// =======================================================

function renderTestimonials() {
  const testimonialsGrid = document.querySelector("#testimonials-grid");
  const testimonialsSection = document.querySelector("#testimonials");

  if (!testimonialsGrid || !testimonialsSection) return;

  // Clear existing cards before rendering
  testimonialsGrid.replaceChildren();

  // Safely get testimonials data
  const testimonials = Array.isArray(siteData.testimonials)
    ? siteData.testimonials
    : [];

  // Keep only testimonials with valid name and message
  const validTestimonials = testimonials.filter((testimonial) => {
    return (
      testimonial &&
      typeof testimonial.name === "string" &&
      testimonial.name.trim() !== "" &&
      typeof testimonial.message === "string" &&
      testimonial.message.trim() !== ""
    );
  });

  // Update testimonials section visibility
  sectionDataState.testimonials = validTestimonials.length > 0;

  // Render valid testimonials
  validTestimonials.forEach((testimonial) => {
    const testimonialCard = document.createElement("article");

    testimonialCard.classList.add("testimonial-card", "reveal");

    // Testimonial Message
    const testimonialMessage = document.createElement("p");

    testimonialMessage.classList.add("testimonial-message");
    testimonialMessage.textContent = `“${testimonial.message.trim()}”`;

    // Testimonial Author
    const testimonialAuthor = document.createElement("div");

    testimonialAuthor.classList.add("testimonial-author");

    // Author Image (optional)
    if (
      typeof testimonial.image === "string" &&
      isValidImagePath(testimonial.image)
    ) {
      const testimonialImage = document.createElement("img");

      testimonialImage.classList.add("testimonial-image");

      setImage(testimonialImage, {
        src: testimonial.image,
        alt: `Photo of ${testimonial.name.trim()}`,
      });

      // Remove image if it fails to load
      testimonialImage.addEventListener("error", () => {
        testimonialImage.remove();
      });

      testimonialAuthor.appendChild(testimonialImage);
    }

    // Author Information
    const testimonialInfo = document.createElement("div");

    testimonialInfo.classList.add("testimonial-info");

    // Author Name
    const testimonialName = document.createElement("h3");

    testimonialName.textContent = testimonial.name.trim();

    testimonialInfo.appendChild(testimonialName);

    // Author Role (optional)
    if (
      typeof testimonial.role === "string" &&
      testimonial.role.trim() !== ""
    ) {
      const testimonialRole = document.createElement("span");

      testimonialRole.textContent = testimonial.role.trim();

      testimonialInfo.appendChild(testimonialRole);
    }

    // Add author information
    testimonialAuthor.appendChild(testimonialInfo);

    // Add content to card
    testimonialCard.appendChild(testimonialMessage);
    testimonialCard.appendChild(testimonialAuthor);

    // Add card to grid
    testimonialsGrid.appendChild(testimonialCard);
  });
}

// =======================================================
// INITIALIZE TESTIMONIALS
// =======================================================

renderTestimonialsContent();
renderTestimonials();

/* ============================================================
   11 — PRICING
   ============================================================ */

// =======================================================
// PRICING SECTION CONTENT
// =======================================================

function renderPricingContent() {
  setSectionContent("pricing", siteData.pricingContent);
}

function renderPricing() {
  const pricingGrid = document.querySelector("#pricing-grid");

  if (!pricingGrid) return;

  // Clear existing cards before rendering
  pricingGrid.replaceChildren();

  // Safely get pricing data
  const pricingPlans = Array.isArray(siteData.pricing) ? siteData.pricing : [];

  // Keep only plans with valid name and price
  const validPricing = pricingPlans.filter((plan) => {
    return (
      plan &&
      typeof plan.name === "string" &&
      plan.name.trim() !== "" &&
      typeof plan.price === "string" &&
      plan.price.trim() !== ""
    );
  });

  // Update section visibility
  sectionDataState.pricing = validPricing.length > 0;

  // Render valid pricing plans
  validPricing.forEach((plan) => {
    const pricingCard = document.createElement("article");

    pricingCard.classList.add("pricing-card", "reveal");

    // Featured plan
    if (plan.featured === true) {
      pricingCard.classList.add("featured");

      const pricingBadge = document.createElement("span");

      pricingBadge.classList.add("pricing-badge");
      pricingBadge.textContent = "Popular";

      pricingCard.appendChild(pricingBadge);
    }

    // Plan Name
    const pricingName = document.createElement("h3");

    pricingName.classList.add("pricing-name");
    pricingName.textContent = plan.name.trim();

    pricingCard.appendChild(pricingName);

    // Price
    const pricingPrice = document.createElement("div");

    pricingPrice.classList.add("price");
    pricingPrice.textContent = plan.price.trim();

    // Billing Period (optional)
    if (typeof plan.period === "string" && plan.period.trim() !== "") {
      const pricingPeriod = document.createElement("span");

      pricingPeriod.classList.add("pricing-period");
      pricingPeriod.textContent = ` ${plan.period.trim()}`;

      pricingPrice.appendChild(pricingPeriod);
    }

    pricingCard.appendChild(pricingPrice);

    // Plan Description (optional)
    if (
      typeof plan.description === "string" &&
      plan.description.trim() !== ""
    ) {
      const pricingDescription = document.createElement("p");

      pricingDescription.classList.add("pricing-description");
      pricingDescription.textContent = plan.description.trim();

      pricingCard.appendChild(pricingDescription);
    }

    // Plan Features (optional)
    const validFeatures = Array.isArray(plan.features)
      ? plan.features.filter(
          (feature) => typeof feature === "string" && feature.trim() !== "",
        )
      : [];

    if (validFeatures.length > 0) {
      const featuresList = document.createElement("ul");

      featuresList.classList.add("pricing-features");

      validFeatures.forEach((feature) => {
        const featureItem = document.createElement("li");

        featureItem.textContent = feature.trim();

        featuresList.appendChild(featureItem);
      });

      pricingCard.appendChild(featuresList);
    }

    // Plan Button (optional)
    const buttonText =
      typeof plan.buttonText === "string" ? plan.buttonText.trim() : "";

    const buttonLink =
      typeof plan.buttonLink === "string" ? plan.buttonLink.trim() : "";

    if (buttonText && isSafeHref(buttonLink)) {
      const pricingButton = document.createElement("a");

      pricingButton.classList.add("btn", "btn-primary", "pricing-button");

      pricingButton.textContent = buttonText;
      pricingButton.href = buttonLink;

      // Open external links in a new tab
      if (/^https?:\/\//i.test(buttonLink)) {
        pricingButton.target = "_blank";
        pricingButton.rel = "noopener noreferrer";
      }

      pricingCard.appendChild(pricingButton);
    }

    // Add card to grid
    pricingGrid.appendChild(pricingCard);
  });
}

renderPricingContent();
renderPricing();

/* ============================================================
   12 — FAQ
   ============================================================ */

function renderFaqContent() {
  setSectionContent("faq", siteData.faqContent);
}

function renderFAQ() {
  const faqList = document.querySelector("#faq-list");

  if (!faqList) return;

  // Clear existing FAQ items before rendering
  faqList.replaceChildren();

  // Safely get FAQ data
  const faqItems = Array.isArray(siteData.faq) ? siteData.faq : [];

  // Keep only FAQ items with valid question and answer
  const validFAQs = faqItems.filter((item) => {
    return (
      item &&
      typeof item === "object" &&
      typeof item.question === "string" &&
      item.question.trim() !== "" &&
      typeof item.answer === "string" &&
      item.answer.trim() !== ""
    );
  });

  // Update FAQ section visibility
  sectionDataState.faq = validFAQs.length > 0;

  // Render valid FAQ items
  validFAQs.forEach((item) => {
    const faqItem = document.createElement("details");

    faqItem.classList.add("faq-item", "reveal");

    // FAQ Question
    const faqQuestion = document.createElement("summary");

    faqQuestion.classList.add("faq-question");

    // Question Text
    const questionText = document.createElement("span");

    questionText.textContent = item.question.trim();

    // FAQ Icon
    const faqIcon = document.createElement("span");

    faqIcon.classList.add("faq-icon");
    faqIcon.textContent = "+";

    // Add question text and icon
    faqQuestion.appendChild(questionText);
    faqQuestion.appendChild(faqIcon);

    // FAQ Answer Container
    const faqAnswer = document.createElement("div");

    faqAnswer.classList.add("faq-answer");

    // FAQ Answer Text
    const faqAnswerText = document.createElement("p");

    faqAnswerText.textContent = item.answer.trim();

    faqAnswer.appendChild(faqAnswerText);

    // Add question and answer to FAQ item
    faqItem.appendChild(faqQuestion);
    faqItem.appendChild(faqAnswer);

    // Add FAQ item to list
    faqList.appendChild(faqItem);
  });

  // Accordion: Allow only one open item at a time
  const renderedFAQItems = faqList.querySelectorAll(".faq-item");

  renderedFAQItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      renderedFAQItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.open) {
          otherItem.open = false;
        }
      });
    });
  });
}

renderFaqContent();
renderFAQ();

/* ============================================================
   13 — CTA
   ============================================================ */

function renderCTAContent() {
  const content = siteData.cta || {};

  const ctaSection = document.querySelector("#cta");
  if (!ctaSection) return;

  const ctaEyebrow = document.querySelector("#cta-eyebrow");
  const ctaTitle = document.querySelector("#cta-title");
  const ctaDescription = document.querySelector("#cta-description");
  const ctaButton = document.querySelector("#cta-button");

  const eyebrow =
    typeof content.eyebrow === "string" ? content.eyebrow.trim() : "";

  const title = typeof content.title === "string" ? content.title.trim() : "";

  const description =
    typeof content.description === "string" ? content.description.trim() : "";

  const buttonText =
    typeof content.button?.text === "string" ? content.button.text.trim() : "";

  const buttonLink =
    typeof content.button?.link === "string" ? content.button.link.trim() : "";

  // Validate the button link before using it
  const isValidButtonLink = isSafeHref(buttonLink);

  // Check whether the CTA has any meaningful content
  const hasContent = Boolean(
    eyebrow || title || description || (buttonText && isValidButtonLink),
  );

  if (ctaEyebrow) {
    ctaEyebrow.textContent = eyebrow;
    ctaEyebrow.hidden = !eyebrow;
  }

  if (ctaTitle) {
    ctaTitle.textContent = title;
    ctaTitle.hidden = !title;
  }

  if (ctaDescription) {
    ctaDescription.textContent = description;
    ctaDescription.hidden = !description;
  }

  if (ctaButton) {
    if (buttonText && isValidButtonLink) {
      ctaButton.textContent = buttonText;
      ctaButton.href = buttonLink;
      ctaButton.hidden = false;
    } else {
      ctaButton.removeAttribute("href");
      ctaButton.textContent = "";
      ctaButton.hidden = true;
    }
  }

  sectionDataState.cta = hasContent;
}

renderCTAContent();

/* ============================================================
   14 — CONTACT
   ============================================================ */

function renderContactContent() {
  const content = siteData.contact || {};

  const contactEyebrow = document.querySelector("#contact-eyebrow");
  const contactTitle = document.querySelector("#contact-title");
  const contactDescription = document.querySelector("#contact-description");

  const contactEmail = document.querySelector("#contact-email");
  const contactPhone = document.querySelector("#contact-phone");
  const contactAddress = document.querySelector("#contact-address");

  const contactInfo = document.querySelector(".contact-info");
  const contactFormElement = document.querySelector(".contact-form");

  const eyebrow =
    typeof content.eyebrow === "string" ? content.eyebrow.trim() : "";

  const title = typeof content.title === "string" ? content.title.trim() : "";

  const description =
    typeof content.description === "string" ? content.description.trim() : "";

  if (contactEyebrow) contactEyebrow.textContent = eyebrow;
  if (contactTitle) contactTitle.textContent = title;
  if (contactDescription) contactDescription.textContent = description;

  // Email
  const email = typeof content.email === "string" ? content.email.trim() : "";

  const validEmail = isValidEmail(email);

  if (contactEmail) {
    const emailItem = contactEmail.closest(".contact-item");

    if (validEmail) {
      contactEmail.textContent = email;
      contactEmail.href = `mailto:${email}`;
    } else {
      contactEmail.textContent = "";
      contactEmail.removeAttribute("href");
    }

    if (emailItem) emailItem.hidden = !validEmail;
  }

  // Phone
  const phone = typeof content.phone === "string" ? content.phone.trim() : "";

  const validPhone = isValidPhone(phone);

  if (contactPhone) {
    const phoneItem = contactPhone.closest(".contact-item");

    if (validPhone) {
      contactPhone.textContent = phone;
      contactPhone.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
    } else {
      contactPhone.textContent = "";
      contactPhone.removeAttribute("href");
    }

    if (phoneItem) phoneItem.hidden = !validPhone;
  }

  // Address
  const address =
    typeof content.address === "string" ? content.address.trim() : "";

  if (contactAddress) {
    const addressItem = contactAddress.closest(".contact-item");

    contactAddress.textContent = address;

    if (addressItem) addressItem.hidden = !address;
  }

  // Contact Information Visibility
  if (contactInfo) {
    const hasVisibleItems = contactInfo.querySelector(
      ".contact-item:not([hidden])",
    );

    contactInfo.hidden = !hasVisibleItems;
  }

  // Contact Section Availability
  sectionDataState.contact = Boolean(
    eyebrow || title || description || validEmail || validPhone || address,
  );
}

renderContactContent();

/* ============================================================
   15 — CONTACT FORM
   ============================================================ */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    // Development log only
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    // This form does not send messages yet
    alert(
      "Thank you! This is a demo form. Your message has not been sent yet.",
    );

    contactForm.reset();
  });
}

/* ============================================================
   16 — FOOTER
   ============================================================ */

const footerBrandName = document.querySelector("#footer-brand-name");
const footerDescription = document.querySelector("#footer-description");
const footerSocialLinks = document.querySelector("#footer-social-links");
const footerCopyright = document.querySelector("#footer-copyright");

const footerSiteInfo = siteData.site || {};
const footerData = siteData.footer || {};

const brandName =
  typeof footerSiteInfo.name === "string" ? footerSiteInfo.name.trim() : "";

const siteDescription =
  typeof footerSiteInfo.description === "string"
    ? footerSiteInfo.description.trim()
    : "";

const copyrightText =
  typeof footerData.copyright === "string" ? footerData.copyright.trim() : "";

if (footerBrandName) {
  footerBrandName.textContent = brandName;
}

if (footerDescription) {
  footerDescription.textContent = siteDescription;
}

if (footerSocialLinks) {
  footerSocialLinks.replaceChildren();

  const socialLinks = Array.isArray(footerData.socialLinks)
    ? footerData.socialLinks
    : [];

  socialLinks.forEach((social) => {
    if (!social || typeof social !== "object") return;

    const name = typeof social.name === "string" ? social.name.trim() : "";

    const url = typeof social.url === "string" ? social.url.trim() : "";

    function isValidExternalUrl(value) {
      if (typeof value !== "string") return false;

      try {
        const url = new URL(value.trim());

        return (
          (url.protocol === "https:" || url.protocol === "http:") &&
          Boolean(url.hostname.includes("."))
        );
      } catch {
        return false;
      }
    }

    // Accept only HTTP and HTTPS social links
    if (!name || !isValidExternalUrl(url)) return;

    const link = document.createElement("a");

    link.href = url;
    link.textContent = name;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", name);

    footerSocialLinks.appendChild(link);
  });
}

if (footerCopyright) {
  footerCopyright.textContent = `© ${new Date().getFullYear()} ${brandName}. ${copyrightText}`;
}

/* ============================================================
   17 — WHATSAPP BUTTON
   ============================================================ */

const whatsappButton = document.querySelector("#whatsapp-button");

if (whatsappButton) {
  whatsappButton.removeAttribute("href");
  whatsappButton.classList.remove("is-ready", "is-hidden");

  const rawWhatsAppNumber =
    typeof siteData.contact?.whatsapp === "string"
      ? siteData.contact.whatsapp
      : "";

  const normalizedWhatsApp = rawWhatsAppNumber.trim();

  const hasValidCharacters = /^\+?[0-9\s()-]+$/.test(normalizedWhatsApp);

  const whatsappNumber = normalizedWhatsApp.replace(/\D/g, "");

  const isValidWhatsApp =
    hasValidCharacters &&
    whatsappNumber.length >= 8 &&
    whatsappNumber.length <= 15 &&
    !whatsappNumber.startsWith("0");

  if (isValidWhatsApp) {
    whatsappButton.href = `https://wa.me/${whatsappNumber}`;
    whatsappButton.classList.add("is-ready");
    whatsappButton.hidden = false;

    const protectedElements = document.querySelectorAll(
      ".faq-list, .contact-info, .contact-form",
    );

    function checkWhatsAppOverlap() {
      if (whatsappButton.hidden || document.activeElement === whatsappButton) {
        return;
      }

      const buttonRect = whatsappButton.getBoundingClientRect();
      let hasOverlap = false;

      protectedElements.forEach((element) => {
        if (element.hidden) return;

        const elementRect = element.getBoundingClientRect();

        const isOverlapping =
          buttonRect.left < elementRect.right &&
          buttonRect.right > elementRect.left &&
          buttonRect.top < elementRect.bottom &&
          buttonRect.bottom > elementRect.top;

        if (isOverlapping) {
          hasOverlap = true;
        }
      });

      whatsappButton.classList.toggle("is-hidden", hasOverlap);
    }

    checkWhatsAppOverlap();

    window.addEventListener("scroll", checkWhatsAppOverlap, {
      passive: true,
    });

    window.addEventListener("resize", checkWhatsAppOverlap);

    whatsappButton.addEventListener("blur", checkWhatsAppOverlap);
  } else {
    whatsappButton.hidden = true;
  }
}
/* ============================================================
   18 — SCROLL REVEAL
   ============================================================ */

// Keep the observer accessible to other functions
let revealObserver = null;

// Observe reveal elements that are currently available
function observeRevealElements() {
  const revealElements = document.querySelectorAll(
    ".reveal:not(.reveal-visible)",
  );

  revealElements.forEach((element) => {
    // Ignore elements inside hidden sections or hidden containers
    if (element.closest("[hidden]")) return;

    // Avoid observing the same element more than once
    if (revealObserver) {
      revealObserver.observe(element);
    }
  });
}

// Check browser support
if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("reveal-visible");

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
    },
  );

  observeRevealElements();
} else {
  // Show all reveal elements if IntersectionObserver is unsupported
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("reveal-visible");
  });
}
// ============================================================
// 19 — SECTION VISIBILITY
// ============================================================

function manageSectionVisibility() {
  const sectionConfig = siteData.settings?.sections || {};

  const sectionMap = {
    hero: "home",
    about: "about",
    services: "services",
    portfolio: "portfolio",
    testimonials: "testimonials",
    pricing: "pricing",
    faq: "faq",
    cta: "cta",
    contact: "contact",
  };

  Object.entries(sectionMap).forEach(([sectionName, sectionId]) => {
    const section = document.getElementById(sectionId);

    if (!section) return;

    // Check whether the section has valid content
    const hasValidData = sectionDataState[sectionName] === true;

    // Check whether the user enabled this section
    const isEnabled = sectionConfig[sectionName] !== false;

    // Determine final visibility
    const isVisible = isEnabled && hasValidData;

    section.hidden = !isVisible;

    // Update navigation links
    const navigationLinks = document.querySelectorAll(
      `a[href="#${sectionId}"]`,
    );

    navigationLinks.forEach((link) => {
      const navItem = link.closest("li");

      if (navItem) {
        navItem.hidden = !isVisible;
      } else {
        link.hidden = !isVisible;
      }
    });
  });

  // Observe reveal elements after updating section visibility
  observeRevealElements();
}

manageSectionVisibility();
