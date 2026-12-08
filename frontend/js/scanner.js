
const imageInput = document.getElementById("wasteImage");
const imagePreview = document.getElementById("imagePreview");
const classifyButton = document.getElementById("classifyButton");
const statusMessage = document.getElementById("statusMessage");

let selectedImage = null;

// Select image
imageInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) {
        return;
    }

    // Check image type
    if (!file.type.startsWith("image/")) {
        statusMessage.textContent = "Please select a valid image.";
        imageInput.value = "";
        classifyButton.disabled = true;
        return;
    }

    // Check image size (maximum 5 MB)
    if (file.size > 5 * 1024 * 1024) {
        statusMessage.textContent = "Image must be smaller than 5 MB.";
        imageInput.value = "";
        classifyButton.disabled = true;
        return;
    }

    selectedImage = file;

    // Display image preview
    const reader = new FileReader();

    reader.onload = function (event) {
        imagePreview.innerHTML = "";

        const image = document.createElement("img");
        image.src = event.target.result;
        image.alt = "Selected waste image";

        image.style.width = "100%";
        image.style.maxWidth = "350px";
        image.style.maxHeight = "300px";
        image.style.objectFit = "contain";
        image.style.borderRadius = "12px";

        imagePreview.appendChild(image);
    };

    reader.readAsDataURL(file);

    classifyButton.disabled = false;
    statusMessage.textContent = "Image selected successfully! Ready to classify.";
});

// Classify button
classifyButton.addEventListener("click", function () {

    if (!selectedImage) {
        statusMessage.textContent = "Please select an image first.";
        return;
    }

    statusMessage.textContent =
        "Image is ready. AI prediction will be connected after backend development.";

});
