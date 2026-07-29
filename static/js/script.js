console.log("PixelRevive Loaded");

const card = document.querySelector(".upload-card");
const input = document.querySelector("#imageInput");
const preview = document.querySelector("#previewImage");

card.addEventListener("click", function(){
    input.click();
});

input.addEventListener("change", function(event){
    const file = event.target.files[0];
    console.log(file);
    if (!file) return;
    const imageURL = URL.createObjectURL(file);
    preview.src = imageURL;
    preview.style.display = "block";
});