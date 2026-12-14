"use strict";

const DATA_URL = "data/products.json";
const FAV_KEY = "favoritAisyahCake";

const filterButtons = document.querySelectorAll(".filter-button");
const productSummary = document.querySelector("#product-summary");
const productContainer = document.querySelector("#produk-dinamis");
const searchInput = document.querySelector("#cari");
const sortSelect = document.querySelector("#urut"); 
const summaryBody = document.querySelector("#ringkasan-body");

let allProducts = [];
let activeCategory = "semua";
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const data = JSON.parse(localStorage.getItem(FAV_KEY));
    if (Array.isArray(data) && data.every((id) => typeof id === "string")) {
      return data;
    }
  } catch (error) {
    console.warn("Data favorit tidak dapat dibaca:", error.message);
  }
  return [];
}

function saveFavorites() {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.warn("Favorit tidak dapat disimpan:", error.message);
  }
}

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
  const col = document.createElement("div");
  col.className = "col";

  const card = document.createElement("article");
  card.className = "product-card h-100";

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = produk.gambar;
  img.alt = `Kue ${produk.kategori} Aisyah Cake`;
  img.width = 640;
  img.height = 480;
  img.loading = "lazy";
  figure.append(img);
  card.append(figure);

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

  const isFav = favorites.includes(produk.id);
  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.className = "fav-button";
  favButton.dataset.id = produk.id;
  favButton.setAttribute("aria-pressed", String(isFav));
  favButton.setAttribute("aria-label", `Favorit: ${produk.nama}`);
  favButton.textContent = isFav ? "★ Favorit" : "☆ Tandai favorit";
  card.append(favButton);

  col.append(card);
  return col;
}

function tampilkanPesan(pesan, className = "empty-state") {
  if (!productContainer) return;

  const col = document.createElement("div");
  col.className = "col-12";

  const message = document.createElement("p");
  message.className = className;
  message.textContent = pesan;

  col.append(message);
  productContainer.replaceChildren(col);
}

function urutkan(daftar) {
  const hasil = [...daftar];
  const mode = sortSelect ? sortSelect.value : "default";

  if (mode === "harga-asc") {
    hasil.sort((a, b) => a.harga - b.harga);
  } else if (mode === "harga-desc") {
    hasil.sort((a, b) => b.harga - a.harga);
  } else if (mode === "nama") {
    hasil.sort((a, b) => a.nama.localeCompare(b.nama, "id"));
  }
  return hasil;
}

function renderProducts(kategoriAktif = activeCategory) {
  if (!productContainer) return;

  activeCategory = kategoriAktif;

  //produk dengan stok 0 tidak dimasukkan ke daftar produk yang dapat ditampilkan.
  const availableProducts = allProducts.filter(
    (produk) => Number(produk.stok) > 0
  );

  const kata = searchInput ? searchInput.value.trim().toLowerCase() : "";

  let productsToShow = availableProducts.filter((produk) => {
    let cocokKategori;

    if (kategoriAktif === "semua") {
      cocokKategori = true;
    } else if (kategoriAktif === "favorit") {
      cocokKategori = favorites.includes(produk.id);
    } else {
      cocokKategori = ubahKategori(produk.kategori) === kategoriAktif;
    }

    const cocokCari =
      produk.nama.toLowerCase().includes(kata) ||
      produk.deskripsi.toLowerCase().includes(kata);

    return cocokKategori && cocokCari;
  });

  productsToShow = urutkan(productsToShow); 

  productContainer.replaceChildren();

  if (productsToShow.length === 0) {
    tampilkanPesan(
      kategoriAktif === "favorit"
        ? "Belum ada favorit. Klik tombol ☆ pada kue yang Anda suka."
        : "Tidak ada produk yang cocok dengan pilihan Anda.",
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

function renderRingkasan() {
  if (!summaryBody) return;

  const kelompok = allProducts.reduce((hasil, produk) => {
    if (!hasil[produk.kategori]) hasil[produk.kategori] = [];
    hasil[produk.kategori].push(produk);
    return hasil;
  }, {});

  const barisTabel = Object.entries(kelompok).map(([kategori, daftar]) => {
    const harga = daftar.map((p) => p.harga);
    const termurah = Math.min(...harga);
    const termahal = Math.max(...harga);
    const tersedia = daftar.filter((p) => p.stok > 0).length;

    const tr = document.createElement("tr");

    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = kategori;

    const tdJumlah = document.createElement("td");
    tdJumlah.textContent = daftar.length;

    const tdHarga = document.createElement("td");
    tdHarga.textContent =
      termurah === termahal
        ? formatRupiah(termurah)
        : `${formatRupiah(termurah)} – ${formatRupiah(termahal)}`;

    const tdStok = document.createElement("td");
    tdStok.textContent = `${tersedia} dari ${daftar.length}`;

    tr.append(th, tdJumlah, tdHarga, tdStok);
    return tr;
  });

  summaryBody.replaceChildren(...barisTabel);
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

function pasangAlatKatalog() {
  if (searchInput) {
    searchInput.addEventListener("input", () => renderProducts());
  }
  if (sortSelect) {
    sortSelect.addEventListener("change", () => renderProducts());
  }

  if (productContainer) {
    productContainer.addEventListener("click", (event) => {
      const tombol = event.target.closest(".fav-button");
      if (!tombol) return;

      const id = tombol.dataset.id;
      favorites = favorites.includes(id)
        ? favorites.filter((item) => item !== id)
        : [...favorites, id];

      saveFavorites();
      renderProducts();

      const baru = productContainer.querySelector(
        `.fav-button[data-id="${id}"]`
      );
      (baru || productSummary).focus();
    });
  }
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
    renderRingkasan();
  } catch (error) {
    console.error("Kesalahan saat memuat katalog:", error);
    tampilkanPesan(
      "Maaf, data produk gagal dimuat. Silakan muat ulang halaman.",
      "empty-state error-state"
    );

    if (summaryBody) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = "Ringkasan tidak dapat ditampilkan.";
    tr.append(td);
    summaryBody.replaceChildren(tr);
  }

    if (productSummary) {
      productSummary.textContent = "Katalog produk tidak dapat ditampilkan.";
    }
  }
}

pasangFilter();
pasangAlatKatalog();
loadProducts();
