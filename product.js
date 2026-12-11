/* Product details page for The Speaking Books.
   Product information is shared with index.html through products.js. */
(() => {
  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id"));
  const product = products.find(item => item.id === productId);
  const container = document.getElementById("detailsContainer");

  const money = amount => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);

  const setText = (id, value, fallback = "Not specified") => {
    document.getElementById(id).textContent = value || fallback;
  };

  if (!product) {
    container.innerHTML = `
      <section class="not-found">
        <div class="eyebrow">The Speaking Books</div>
        <h1>We couldn't find that book.</h1>
        <p>The product link may be incorrect or the book may no longer be listed.</p>
        <a class="button" href="index.html#shop">Return to Bookshop</a>
      </section>`;
    return;
  }

  document.title = `${product.title} | The Speaking Books`;
  setText("breadcrumbTitle", product.title);
  setText("category", product.categoryLabel, "Book");
  setText("title", product.title);
  setText("author", product.author, "");
  setText("price", money(product.price));
  setText("oldPrice", product.oldPrice ? money(product.oldPrice) : "", "");
  setText("publisher", product.publisher);
  setText("language", product.language);
  setText("format", product.format);
  setText("longDescription", product.longDescription || product.description, "");

  const highlights = Array.isArray(product.highlights) ? product.highlights : [];
  if (highlights.length) {
    document.getElementById("highlightsSection").hidden = false;
    const list = document.getElementById("highlights");
    highlights.forEach(text => {
      const li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
    });
  }

  const images = Array.isArray(product.images)
    ? product.images.filter(path => typeof path === "string" && path.trim())
    : [];

  const mainFrame = document.getElementById("mainImageFrame");
  const mainImage = document.getElementById("mainImage");
  const placeholderTitle = document.getElementById("placeholderTitle");
  const thumbnails = document.getElementById("thumbnails");
  const counter = document.getElementById("imageCounter");
  const prevButton = document.getElementById("prevImage");
  const nextButton = document.getElementById("nextImage");
  let activeImage = 0;

  placeholderTitle.textContent = product.title;
  const showImage = index => {
    if (!images.length) return;
    activeImage = (index + images.length) % images.length;
    mainImage.src = images[activeImage];
    mainImage.alt = `${product.title} — photograph ${activeImage + 1}`;
    mainFrame.classList.add("has-image");
    counter.textContent = `${activeImage + 1} / ${images.length}`;
    [...thumbnails.querySelectorAll("button")].forEach((button, i) => {
      button.classList.toggle("active", i === activeImage);
      button.setAttribute("aria-pressed", String(i === activeImage));
    });
    prevButton.disabled = images.length < 2;
    nextButton.disabled = images.length < 2;
  };

  if (images.length) {
    images.forEach((src, index) => {
      const thumbButton = document.createElement("button");
      thumbButton.type = "button";
      thumbButton.setAttribute("aria-label", `View product image ${index + 1}`);
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${product.title} thumbnail ${index + 1}`;
      thumbButton.appendChild(img);
      thumbButton.addEventListener("click", () => showImage(index));
      thumbnails.appendChild(thumbButton);

      const galleryButton = document.createElement("button");
      galleryButton.type = "button";
      galleryButton.setAttribute("aria-label", `View larger image ${index + 1}`);
      const galleryImg = document.createElement("img");
      galleryImg.src = src;
      galleryImg.alt = `${product.title} view ${index + 1}`;
      galleryButton.appendChild(galleryImg);
      galleryButton.addEventListener("click", () => {
        showImage(index);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      document.getElementById("imageGallery").appendChild(galleryButton);
    });
    document.getElementById("moreImagesSection").hidden = images.length < 2;
    showImage(0);
  } else {
    counter.textContent = "Photographs to be added";
    prevButton.hidden = true;
    nextButton.hidden = true;
  }

  prevButton.addEventListener("click", () => showImage(activeImage - 1));
  nextButton.addEventListener("click", () => showImage(activeImage + 1));

  document.getElementById("addButton").addEventListener("click", () => {
    let cart = [];
    try {
      const saved = JSON.parse(localStorage.getItem("speakingBooksCart") || "[]");
      cart = Array.isArray(saved) ? saved : [];
    } catch {
      cart = [];
    }

    const item = cart.find(entry => entry.id === product.id);
    if (item) item.qty = Math.max(1, Number(item.qty) || 1) + 1;
    else cart.push({ id: product.id, qty: 1 });

    localStorage.setItem("speakingBooksCart", JSON.stringify(cart));
    document.getElementById("addedMessage").textContent =
      `${product.title} has been added to your bag.`;
  });

  document.getElementById("enquireButton").addEventListener("click", () => {
    const phoneNumber = "7679051967"; // Keep this in sync with STORE_CONFIG.whatsappNumber in index.html.
    const message = `Hare Krishna! I would like to enquire about:\n${product.title}\nListed price: ${money(product.price)}\nPlease share availability and shipping details.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
})();
