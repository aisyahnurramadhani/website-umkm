"use strict";

//PINDAH KE FILE JS CATALOG-API.JS DAN PRODUCTS.JSON

// // DATA PRODUK UMKM (ARRAY OF OBJECT)
// const produkUMKM = [
//   {
//     nama: "Apem Original",
//     kategori: "Apem",
//     harga: 3000,
//     satuan: "pcs",
//     stok: 20,
//     unggulan: true,
//     deskripsi: "Apem dengan rasa original."
//   },
//   {
//     nama: "Apem Isi Matcha",
//     kategori: "Apem",
//     harga: 4000,
//     satuan: "pcs",
//     stok: 0,
//     unggulan: false,
//     deskripsi: "Apem dengan isian matcha."
//   },
//   {
//     nama: "Apem Isi Selai Nanas",
//     kategori: "Apem",
//     harga: 4000,
//     satuan: "pcs",
//     stok: 10,
//     unggulan: false,
//     deskripsi: "Apem dengan isian selai nanas."
//   },
//   {
//     nama: "Kamir Original",
//     kategori: "Kamir",
//     harga: 3000,
//     satuan: "pcs",
//     stok: 15,
//     unggulan: false,
//     deskripsi: "Kamir dengan rasa original."
//   },
//   {
//     nama: "Kamir Isi Khunafa",
//     kategori: "Kamir",
//     harga: 5000,
//     satuan: "pcs",
//     stok: 15,
//     unggulan: true,
//     deskripsi: "Kamir dengan isian khunafa."
//   },
//   {
//     nama: "Kamir Isi Matcha",
//     kategori: "Kamir",
//     harga: 4500,
//     satuan: "pcs",
//     stok: 8,
//     unggulan: false,
//     deskripsi: "Kamir dengan isian matcha."
//   },
//   {
//     nama: "Kamir Isi Selai Nanas",
//     kategori: "Kamir",
//     harga: 3500,
//     satuan: "pcs",
//     stok: 10,
//     unggulan: false,
//     deskripsi: "Kamir dengan isian selai nanas."
//   },
//   {
//     nama: "Kue Dongkal Original",
//     kategori: "Kue Dongkal",
//     harga: 10000,
//     satuan: "box",
//     stok: 5,
//     unggulan: true,
//     deskripsi: "Kue dongkal tradisional."
//   },
//   {
//     nama: "Kue Dongkal Pandan",
//     kategori: "Kue Dongkal",
//     harga: 12000,
//     satuan: "box",
//     stok: 10,
//     unggulan: false,
//     deskripsi: "Kue dongkal dengan aroma pandan."
//   },
//   {
//     nama: "Ogel Ogel Original",
//     kategori: "Ogel Ogel",
//     harga: 10000,
//     satuan: "box",
//     stok: 0,
//     unggulan: false,
//     deskripsi: "Ogel ogel dengan rasa original."
//   }
// ];

// // FUNCTION FORMAT RUPIAH
// function formatRupiah(nilai) {
//   return new Intl.NumberFormat("id-ID", {
//     style: "currency",
//     currency: "IDR",
//     minimumFractionDigits: 0
//   }).format(nilai);
// }

// // FUNCTION STATUS STOK
// function statusStok(stok) {
//   if (stok > 0) {
//     return {
//       label: `Tersedia (${stok})`,
//       class: "stock-available"
//     };
//   }
//   return {
//     label: "Habis (0)",
//     class: "stock-empty"
//   };
// }

// // FUNCTION MEMBUAT ELEMEN PRODUK
// function buatElemenProduk(produk) {
//   const card = document.createElement("article");
//   card.className = "product-card";

//   // Label produk
//   const label = document.createElement("span");
//   label.className = "product-label";
//   label.textContent = produk.unggulan
//     ? "Produk Unggulan"
//     : "Produk Reguler";
//   card.append(label);

//   // Kategori produk
//   const category = document.createElement("p");
//   category.className = "product-category";
//   category.textContent = produk.kategori;
//   card.append(category);

//   // Nama produk
//   const title = document.createElement("h3");
//   title.textContent = produk.nama;
//   card.append(title);

//   // Deskripsi produk
//   const description = document.createElement("p");
//   description.className = "product-description";
//   description.textContent = produk.deskripsi;
//   card.append(description);

//   // Harga produk
//   const price = document.createElement("p");
//   price.className = "product-price";
//   price.textContent =
//     `${formatRupiah(produk.harga)} / ${produk.satuan}`;
//   card.append(price);

//   // Status stok
//   const stok = statusStok(produk.stok);
//   const stock = document.createElement("p");
//   stock.className = `product-stock ${stok.class}`;
//   stock.textContent = `Stok: ${stok.label}`;
//   card.append(stock);

//   return card;
// }

// // ARRAY METHOD FILTER
// const produkTersedia = produkUMKM.filter(
//   (produk) => produk.stok > 0
// );

// // ARRAY METHOD FIND
// const produkRekomendasi = produkUMKM.find(
//   (produk) => produk.unggulan === true
// );

// // DOM SELECTION
// const filterButtons = document.querySelectorAll(
//   ".filter-button"
// );
// const productSummary = document.querySelector(
//   "#product-summary"
// );
// const productContainer = document.querySelector(
//   "#produk-dinamis"
// );

// // FUNCTION MENYESUAIKAN KATEGORI
// function ubahKategori(kategori) {
//   return kategori
//     .toLowerCase()
//     .replace(/^kue\s+/, "")
//     .replace(/\s+/g, "-");
// }

// // FUNCTION RENDER PRODUK 
// function renderProduk(kategoriAktif = "semua") {

//   // Guard target
//   if (!productContainer) {
//     console.warn("Container produk tidak ditemukan.");
//     return;
//   }

//   // Filter produk berdasarkan kategori
//   const produkDitampilkan = produkTersedia.filter(
//     (produk) => {
//       if (kategoriAktif === "semua") {
//         return true;
//       }
//       return ubahKategori(produk.kategori) === kategoriAktif;
//     }
//   );
//   productContainer.replaceChildren();

//   // Empty state
//   if (produkDitampilkan.length === 0) {
//     const pesanKosong = document.createElement("p");
//     pesanKosong.className = "empty-state";
//     pesanKosong.textContent =
//       "Belum ada produk tersedia dalam kategori ini.";
//     productContainer.append(pesanKosong);
//   } else {
//     const daftarElemenProduk = produkDitampilkan.map(
//       (produk) => buatElemenProduk(produk)
//     );
//     productContainer.replaceChildren(...daftarElemenProduk);
//   }

//   // ringkasan jumlah produk
//   if (productSummary) {
//     productSummary.textContent =
//       `Menampilkan ${produkDitampilkan.length} dari ` +
//       `${produkTersedia.length} produk tersedia.`;
//   }
//   console.log(
//     "Jumlah produk ditampilkan:",
//     produkDitampilkan.length
//   );
// }

// // EVENT LISTENER FILTER
// filterButtons.forEach((button) => {
//   button.addEventListener("click", () => {
//     const kategori = button.dataset.category;
//     filterButtons.forEach((tombol) => {
//       tombol.classList.remove("is-active");
//       tombol.setAttribute("aria-pressed", "false");
//     });
//     button.classList.add("is-active");
//     button.setAttribute("aria-pressed", "true");
//     // Menampilkan sesuai kategori
//     renderProduk(kategori);
//   });
// });

// // FOREACH
// produkTersedia.forEach((produk, index) => {
//   console.log(
//     `Produk ${index + 1}:`,
//     produk.nama,
//     formatRupiah(produk.harga)
//   );
// });

// // PENGUJIAN DAN DEBUGGING
// console.log("=== DATA SELURUH PRODUK ===");
// console.table(produkUMKM);

// console.log("=== PRODUK TERSEDIA ===");
// console.table(produkTersedia);

// console.log("=== PRODUK REKOMENDASI ===");
// console.log(produkRekomendasi);

// console.log("=== UJI FORMAT RUPIAH ===");
// console.log(formatRupiah(3000));

// console.log("=== UJI STATUS STOK ===");
// console.log(statusStok(10));
// console.log(statusStok(0));
// console.log(statusStok(5));

// console.log("=== UJI ELEMEN PRODUK ===");
// console.log(buatElemenProduk(produkUMKM[0]));

// // JALANKAN RENDER
// renderProduk();
