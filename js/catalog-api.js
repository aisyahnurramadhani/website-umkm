"use strict";

const DATA_URL = "data/products.json";

const filterButtons = document.querySelectorAll(".filter-button");
const productSummary = document.querySelector("#product-summary");
const productContainer = document.querySelector("#produk-dinamis");

let allProducts = [];
let activeCategory = "semua";

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(nilai);
}

function statusStok(stok) {
  if (stok > 0) {
    return {
      label: `Tersedia (${stok})`,
      class: "stock-available"
    };
  }

  return {
    label: "Habis (0)",
    class: "stock-empty"
  };
}

function ubahKategori(kategori) {
  return kategori
    .toLowerCase()
    .replace(/^kue\s+/, "")
    .replace(/\s+/g, "-");
}

function buatElemenProduk(produk) {
  const card = document.createElement("article");
  card.className = "product-card";

  const label = document.createElement("span");
  label.className = "product-label";
  label.textContent = produk.unggulan
    ? "Produk Unggulan"
    : "Produk Reguler";
  card.append(label);

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = produk.kategori;
  card.append(category);

  const title = document.createElement("h3");
  title.textContent = produk.nama;
  card.append(title);

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = produk.deskripsi;
  card.append(description);

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = `${formatRupiah(produk.harga)} / ${produk.satuan}`;
  card.append(price);

  const stok = statusStok(produk.stok);
  const stock = document.createElement("p");
  stock.className = `product-stock ${stok.class}`;
  stock.textContent = `Stok: ${stok.label}`;
  card.append(stock);

  return card;
}

function tampilkanPesan(pesan, className = "empty-state") {
  if (!productContainer) return;

  const message = document.createElement("p");
  message.className = className;
  message.textContent = pesan;
  productContainer.replaceChildren(message);
}

function renderProducts(kategoriAktif = activeCategory) {
  if (!productContainer) return;

  activeCategory = kategoriAktif;

  //produk dengan stok 0 tidak dimasukkan ke daftar produk yang dapat ditampilkan.
  const availableProducts = allProducts.filter(
    (produk) => Number(produk.stok) > 0
  );

  const productsToShow = availableProducts.filter((produk) => {
    if (kategoriAktif === "semua") return true;
    return ubahKategori(produk.kategori) === kategoriAktif;
  });

  productContainer.replaceChildren();

  if (productsToShow.length === 0) {
    tampilkanPesan(
      "Belum ada produk tersedia dalam kategori ini.",
      "empty-state"
    );
  } else {
    const productElements = productsToShow.map(buatElemenProduk);
    productContainer.replaceChildren(...productElements);
  }

  if (productSummary) {
    productSummary.textContent =
      `Data produk berhasil dimuat. Menampilkan ${productsToShow.length} dari ` +
      `${availableProducts.length} produk tersedia.`;
  }
}

function pasangFilter() {
  filterButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      button.classList.contains("is-active") ? "true" : "false"
    );

    button.addEventListener("click", () => {
      activeCategory = button.dataset.category || "semua";

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      renderProducts(activeCategory);
    });
  });
}

async function loadProducts() {
  if (!productContainer) return;

  tampilkanPesan("Memuat data produk...", "empty-state loading-state");
  if (productSummary) {
    productSummary.textContent = "Sedang mengambil data produk.";
  }

  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(
        `Gagal mengambil data produk. HTTP status: ${response.status}`
      );
    }

    const products = await response.json();

    if (!Array.isArray(products)) {
      throw new Error("Format JSON tidak sesuai: data produk harus berupa array.");
    }

    allProducts = products;
    renderProducts(activeCategory);
  } catch (error) {
    console.error("Kesalahan saat memuat katalog:", error);
    tampilkanPesan(
      "Maaf, data produk gagal dimuat. Silakan muat ulang halaman.",
      "empty-state error-state"
    );

    if (productSummary) {
      productSummary.textContent = "Katalog produk tidak dapat ditampilkan.";
    }
  }
}

pasangFilter();
loadProducts();
