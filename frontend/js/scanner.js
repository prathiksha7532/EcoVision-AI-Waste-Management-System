
const API_URL = "https://ecovision-ai-waste-management-system.onrender.com/api/predict";

const imageInput = document.getElementById("wasteImage");
const imagePreview = document.getElementById("imagePreview");
const classifyButton = document.getElementById("classifyButton");
const statusMessage = document.getElementById("statusMessage");

let selectedImage = null;

// Select image
imageInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) {
        selectedImage = null;
        classifyButton.disabled = true;
        return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        statusMessage.textContent = "Please select JPG, PNG, or WEBP.";
        imageInput.value = "";
        selectedImage = null;
        classifyButton.disabled = true;
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        statusMessage.textContent = "Image must be smaller than 5 MB.";
        imageInput.value = "";
        selectedImage = null;
        classifyButton.disabled = true;
        return;
    }

    selectedImage = file;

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
    statusMessage.textContent = "Image selected successfully!";
});

// Send image to AI backend
classifyButton.addEventListener("click", async function () {

    if (!selectedImage) {
        statusMessage.textContent = "Please select an image first.";
        return;
    }

    classifyButton.disabled = true;
    statusMessage.textContent = "AI is analyzing your image... Please wait.";

    try {
        const formData = new FormData();
        formData.append("file", selectedImage);

        const response = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Prediction request failed: " + response.status);
        }

        const result = await response.json();

        sessionStorage.setItem("ecovisionResult", JSON.stringify(result));

        statusMessage.textContent =
            "Prediction successful! Detected: " +
            result.predicted_waste +
            " (" + result.confidence + "%)";

        // Open results page
        window.location.href = "results.html";

    } catch (error) {
        console.error("Prediction error:", error);
        statusMessage.textContent =
            "Unable to connect to AI. Please try again.";
        classifyButton.disabled = false;
    }
});
