console.log("PixelRevive Loaded");

const card = document.querySelector(".upload-card");
const input = document.querySelector("#imageInput");
const preview = document.querySelector("#previewImage");
const errorMessage = document.querySelector("#errorMessage");
const fileInfo = document.querySelector("#fileInfo");
const fileName = document.querySelector("#fileName");
const fileSize = document.querySelector("#fileSize");

card.addEventListener("click", function () {
  input.click();
});

input.addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!isValidImage(file)) {
    showError("Harus upload gambar!");
    return;
  }
  if (!isValidSize(file)) {
    showError("Ukuran maksimal 10 MB!");
    return;
  }
  showPreview(file);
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

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

card.addEventListener("drop", function (event) {
  event.preventDefault();
  card.classList.remove("dragover");
  const file = event.dataTransfer.files[0];
  if (!file) return;
  if (!isValidImage(file)) {
    showError("Harus upload gambar!");
    return;
  }
  if (!isValidSize(file)) {
    showError("Ukuran maksimal 10 MB!");
    return;
  }
  showPreview(file);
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
