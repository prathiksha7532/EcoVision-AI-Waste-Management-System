
const resultImage = document.getElementById("resultImage");
const predictedCategory = document.getElementById("predictedCategory");
const confidenceValue = document.getElementById("confidenceValue");
const categoryDescription = document.getElementById("categoryDescription");
const confidenceScores = document.getElementById("confidenceScores");
const recyclingSuggestion = document.getElementById("recyclingSuggestion");
const disposalInstructions = document.getElementById("disposalInstructions");

const result = JSON.parse(sessionStorage.getItem("ecovisionResult"));

const wasteInfo = {
    cardboard: {
        description: "Cardboard is a paper-based material commonly used for packaging.",
        suggestion: "Reuse boxes or recycle clean, dry cardboard.",
        disposal: "Keep cardboard dry and separate from food waste."
    },
    glass: {
        description: "Glass is a recyclable material used in bottles and containers.",
        suggestion: "Reuse suitable glass jars or send containers for recycling.",
        disposal: "Keep glass separate and follow local collection rules."
    },
    metal: {
        description: "Metal is a material that can often be recycled.",
        suggestion: "Clean and separate recyclable metal cans.",
        disposal: "Follow your local metal recycling collection rules."
    },
    paper: {
        description: "Paper is a material made from plant fibres.",
        suggestion: "Reuse paper or recycle clean, dry paper.",
        disposal: "Keep paper away from liquids and food waste."
    },
    plastic: {
        description: "Plastic is a widely used material with different recyclable types.",
        suggestion: "Reuse suitable containers and recycle accepted plastic types.",
        disposal: "Check local recycling rules before disposal."
    },
    trash: {
        description: "This item was classified as general trash by the model.",
        suggestion: "Check whether the item can be reused, recycled or composted.",
        disposal: "Use the appropriate local waste collection bin."
    }
};

if (result) {
    const category = (result.predicted_waste || "unknown").toLowerCase();
    const info = wasteInfo[category] || {
        description: "No description is available.",
        suggestion: "Check local recycling guidance.",
        disposal: "Follow local waste disposal rules."
    };

    predictedCategory.textContent =
        category.charAt(0).toUpperCase() + category.slice(1);

    confidenceValue.textContent = result.confidence + "%";
    categoryDescription.textContent = info.description;

    recyclingSuggestion.textContent =
        result.suggestion || info.suggestion;

    disposalInstructions.textContent = info.disposal;

    if (result.all_predictions) {
        confidenceScores.innerHTML = "";

        Object.entries(result.all_predictions).forEach(([name, score]) => {
            const line = document.createElement("p");
            line.textContent =
                name.charAt(0).toUpperCase() +
                name.slice(1) + ": " +
                Number(score).toFixed(2) + "%";

            confidenceScores.appendChild(line);
        });
    }
} else {
    predictedCategory.textContent = "No prediction available";
    confidenceValue.textContent = "--%";
    categoryDescription.textContent = "Please scan a waste image first.";
    recyclingSuggestion.textContent = "Visit the AI Scanner to get suggestions.";
    disposalInstructions.textContent = "No result is available yet.";
}
