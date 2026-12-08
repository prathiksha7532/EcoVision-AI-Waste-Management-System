const resultImage = document.getElementById("resultImage");
const predictedCategory = document.getElementById("predictedCategory");
const confidenceValue = document.getElementById("confidenceValue");
const categoryDescription = document.getElementById("categoryDescription");
const confidenceScores = document.getElementById("confidenceScores");
const recyclingSuggestion = document.getElementById("recyclingSuggestion");
const disposalInstructions = document.getElementById("disposalInstructions");

const result = JSON.parse(localStorage.getItem("ecovisionResult"));

const wasteInfo = {
    Cardboard: {
        description: "Cardboard is a paper-based material commonly used for packaging.",
        suggestion: "Reuse boxes or recycle clean, dry cardboard.",
        disposal: "Keep cardboard dry and separate from food waste."
    },
    Glass: {
        description: "Glass is a recyclable material used in bottles and containers.",
        suggestion: "Reuse suitable glass jars or send containers for recycling.",
        disposal: "Keep broken glass separate and follow local collection rules."
    },
    Metal: {
        description: "Metal is a material that can often be recycled.",
        suggestion: "Clean and separate recyclable metal cans.",
        disposal: "Follow your local metal recycling collection rules."
    },
    Paper: {
        description: "Paper is a material made from plant fibres.",
        suggestion: "Reuse paper or place clean, dry paper in recycling.",
        disposal: "Keep paper away from liquids and food waste."
    },
    Plastic: {
        description: "Plastic is a widely used material with different recyclable types.",
        suggestion: "Reuse suitable containers and recycle accepted plastic types.",
        disposal: "Check local recycling rules before placing plastic in a recycling bin."
    },
    Trash: {
        description: "This item was classified as general trash by the model.",
        suggestion: "Check whether the item can be reused, recycled or composted.",
        disposal: "Place non-recyclable waste in the appropriate local waste bin."
    }
};

if (result) {
    const category = result.category || "Unknown";
    const info = wasteInfo[category] || {
        description: "No description is available.",
        suggestion: "Check local recycling guidance.",
        disposal: "Follow local waste disposal rules."
    };

    predictedCategory.textContent = category;
    confidenceValue.textContent = result.confidence ?? "N/A";
    categoryDescription.textContent = info.description;
    recyclingSuggestion.textContent = info.suggestion;
    disposalInstructions.textContent = info.disposal;

    if (result.image) {
        resultImage.src = result.image;
        resultImage.style.display = "block";
    }

    if (result.all_predictions) {
        confidenceScores.innerHTML = "";

        Object.entries(result.all_predictions).forEach(([name, score]) => {
            const line = document.createElement("p");
            line.textContent = `${name}: ${Number(score).toFixed(2)}%`;
            confidenceScores.appendChild(line);
        });
    }
} else {
    predictedCategory.textContent = "No prediction available";
    confidenceValue.textContent = "-";
    categoryDescription.textContent = "Please scan a waste image first.";
    recyclingSuggestion.textContent = "Visit the AI Scanner to get suggestions.";
    disposalInstructions.textContent = "No result is available yet.";
}
