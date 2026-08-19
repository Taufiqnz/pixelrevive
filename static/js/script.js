console.log("PixelRevive Loaded");

const card = document.querySelector(".upload-card");
const input = document.querySelector("#imageInput");
const preview = document.querySelector("#previewImage");
const errorMessage = document.querySelector("#errorMessage");
const fileInfo = document.querySelector("#fileInfo");
const fileName = document.querySelector("#fileName");
const fileSize = document.querySelector("#fileSize");
const loading = document.querySelector("#loading");

card.addEventListener("click", function () {
  input.click();
});

input.addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (!file) return;
  processFile(file);
});

card.addEventListener("dragover", function (event) {
  event.preventDefault();
  card.classList.add("dragover");
});

function showPreview(file) {
  errorMessage.style.display = "none";
  const imageURL = URL.createObjectURL(file);
  preview.src = imageURL;
  preview.style.display = "block";
  fileName.textContent = file.name;
  fileSize.textContent = (file.size / 1024 / 1024).toFixed(2) + " MB";
  fileInfo.style.display = "block";
}

function processFile(file) {
  if (!isValidImage(file)) {
    showError("Harus upload gambar!");
    return;
  }
  if (!isValidSize(file)) {
    showError("Ukuran maksimal 10 MB!");
    return;
  }
  showPreview(file);
  uploadFile(file);
}

function uploadFile(file) {
  const formData = new FormData();
  formData.append("image", file);
  loading.style.display = "block";
  fetch("/upload", {
    method: "POST",
    body: formData,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Upload gagal");
      }
      return response.json();
    })
    .then((data) => {
      if (data.success) {
        console.log("Berhasil upload:", data.filename);
      }
    })
    .catch((error) => {
      console.error(error);
      showError("Gagal mengupload gambar.");
    })
    .finally(() => {
      loading.style.display = "none";
    });
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

card.addEventListener("drop", function (event) {
  event.preventDefault();
  card.classList.remove("dragover");
  const file = event.dataTransfer.files[0];
  if (!file) return;
  processFile(file);
});

function isValidImage(file) {
  return file.type.startsWith("image/");
}

function isValidSize(file) {
  const MAX_SIZE = 10 * 1024 * 1024;
  return file.size <= MAX_SIZE;
}

card.addEventListener("dragleave", function () {
  card.classList.remove("dragover");
});
