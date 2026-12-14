
const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");

try {
  localStorage.removeItem("dataKontakAisyahCake");
} catch (error) {
  console.warn("Storage tidak dapat diakses:", error.message);
}

if (form && preview) {

  // DAFTAR FIELD
  const fieldNames = [
    "nama",
    "email",
    "whatsapp",
    "paket",
    "waktu",
    "topik",
    "pesan",
    "setuju"
  ];

  // Mengambil elemen form
  function getField(name) {
    return form.elements.namedItem(name);
  }

  // Mengambil elemen pesan error
  function getErrorElement(name) {
    return document.querySelector(`#${name}-error`);
  }

  // PESAN VALIDASI
  function getValidationMessage(field, name) {
    if (field.validity.valueMissing) {
      const messages = {
        nama: "Nama wajib diisi.",
        email: "Email wajib diisi.",
        whatsapp: "Nomor WhatsApp wajib diisi.",
        paket: "Pilih produk yang diminati.",
        pesan: "Pesan wajib diisi.",
        setuju: "Konfirmasi persetujuan wajib dicentang."
      };

      return messages[name] || "Bagian ini wajib diisi.";
    }

    if (field.validity.tooShort) {
      if (name === "nama") {
        return "Nama minimal 3 karakter.";
      }

      if (name === "pesan") {
        return "Pesan minimal 10 karakter.";
      }
    }

    if (field.validity.typeMismatch && name === "email") {
      return "Format email belum benar.";
    }

    if (field.validity.patternMismatch && name === "whatsapp") {
      return "Format nomor WhatsApp belum sesuai. Gunakan 08 diikuti 8–11 angka.";
    }

    return "Periksa kembali isian Anda.";
  }

  // MENAMPILKAN ERROR
  function showError(name, message) {
    const errorElement = getErrorElement(name);

    if (name === "waktu" || name === "topik") {
      document.querySelector(`#${name}-group`)
        .setAttribute("aria-invalid", "true");
    } else {
      getField(name).setAttribute("aria-invalid", "true");
    }

    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  // Menghapus error
  function clearError(name) {
    const errorElement = getErrorElement(name);

    if (name === "waktu" || name === "topik") {
      document.querySelector(`#${name}-group`)
        .setAttribute("aria-invalid", "false");
    } else {
      getField(name).setAttribute("aria-invalid", "false");
    }

    if (errorElement) {
      errorElement.textContent = "";
    }
  }

  // Menghapus seluruh error
  function clearAllErrors() {
    fieldNames.forEach((name) => clearError(name));
  }

  // VALIDASI FORM
  function validateForm() {
    clearAllErrors();

    const invalidFields = [];

    fieldNames.forEach((name) => {

      // Validasi radio waktu dan topik
      if (name === "waktu" || name === "topik") {
        const selected = form.querySelector(
          `input[name="${name}"]:checked`
        );

        if (!selected) {
          const message = name === "waktu"
            ? "Pilih waktu yang nyaman untuk dihubungi."
            : "Pilih topik pertanyaan.";

          showError(name, message);
          invalidFields.push(name);
        }

        return;
      }

      // Validasi field lainnya, termasuk checkbox
      const field = getField(name);

      if (!field.checkValidity()) {
        showError(
          name,
          getValidationMessage(field, name)
        );

        invalidFields.push(name);
      }
    });

    return invalidFields;
  }

  // MENGAMBIL DATA FORM
  function getFormData() {
    const data = new FormData(form);

    return {
      nama: data.get("nama").trim(),
      email: data.get("email").trim(),
      whatsapp: data.get("whatsapp").trim(),
      paket: form.querySelector("#paket").selectedOptions[0].textContent,
      waktu: form.querySelector('input[name="waktu"]:checked')
        .closest("label").textContent.trim(),
      topik: form.querySelector('input[name="topik"]:checked')
        .closest("label").textContent.trim(),
      pesan: data.get("pesan").trim(),

      // Mengambil status checkbox
      setuju: getField("setuju").checked
        ? "Disetujui"
        : "Belum disetujui",

      tanggal: new Date().toLocaleString("id-ID")
    };
  }

  // MENAMPILKAN PREVIEW
  function showPreview(data) {
    preview.textContent = [
      "✓ Berhasil — data form berhasil diproses.",
      "",
      `Nama: ${data.nama}`,
      `Email: ${data.email}`,
      `WhatsApp: ${data.whatsapp}`,
      `Produk: ${data.paket}`,
      `Waktu dihubungi: ${data.waktu}`,
      `Topik: ${data.topik}`,
      `Pesan: ${data.pesan}`,
      `Persetujuan: ${data.setuju}`,
      `Tanggal: ${data.tanggal}`
    ].join("\n");

    preview.classList.remove("status-danger");
    preview.classList.add("status-success");
  }

// VALIDASI SATU FIELD saat pengguna berpindah field
  function validateField(name) {
    // Radio waktu dan topik
    if (name === "waktu" || name === "topik") {
      const selected = form.querySelector(`input[name="${name}"]:checked`);

      if (!selected) {
        showError(
          name,
          name === "waktu"
            ? "Pilih waktu yang nyaman untuk dihubungi."
            : "Pilih topik pertanyaan."
        );
        return false;
      }

      clearError(name);
      return true;
    }

    // Field lain, termasuk checkbox
    const field = getField(name);

    if (!field.checkValidity()) {
      showError(name, getValidationMessage(field, name));
      return false;
    }

    clearError(name);
    return true;
  }

  // EVENT LISTENER INPUT BIASA
  ["nama", "email", "whatsapp", "paket", "pesan"].forEach((name) => {
    const field = getField(name);

    // Saat pindah ke field lain langsung diperiksa
    field.addEventListener("blur", () => validateField(name));

    // Saat mengetik: jika sebelumnya salah, perbarui pesan sampai benar
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(name);
      }
    });

    // Select berubah lewat pilihan (change)
    field.addEventListener("change", () => validateField(name));
  });

  // Event listener radio
  ["waktu", "topik"].forEach((name) => {
    const group = document.querySelector(`#${name}-group`);
    const radios = form.querySelectorAll(`input[name="${name}"]`);

    radios.forEach((radio) => {
       radio.addEventListener("change", () => validateField(name));
    });

    // Fokus meninggalkan seluruh grup tanpa memilih
    group.addEventListener("focusout", (event) => {
      if (!group.contains(event.relatedTarget)) {
        validateField(name);
      }
    });
  });

  // Event listener checkbox
  const checkboxSetuju = getField("setuju");

  checkboxSetuju.addEventListener("change", () => validateField("setuju"));
  checkboxSetuju.addEventListener("blur", () => validateField("setuju"));

  // PROSES SUBMIT FORM
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalidFields = validateForm();

    // Jika masih ada kesalahan
    if (invalidFields.length > 0) {
      preview.textContent =
        "Periksa kembali form. Masih ada bagian yang belum sesuai.";

      preview.classList.remove("status-success");
      preview.classList.add("status-danger");

      // Fokus ke field pertama yang tidak valid
      const firstInvalid = invalidFields[0];

      if (firstInvalid === "waktu" || firstInvalid === "topik") {
        form.querySelector(
          `input[name="${firstInvalid}"]`
        ).focus();
      } else {
        getField(firstInvalid).focus();
      }

      return;
    }

    // Jika semua valid
    const data = getFormData();

    showPreview(data);
  });

}
