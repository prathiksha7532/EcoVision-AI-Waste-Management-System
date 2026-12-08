const historyList = document.getElementById("historyList");
const clearHistoryButton = document.getElementById("clearHistoryButton");

function displayHistory() {
    const scans = JSON.parse(localStorage.getItem("ecovisionHistory")) || [];

    historyList.innerHTML = "";

    if (scans.length === 0) {
        historyList.innerHTML = "<p>No scans yet. Visit the AI Scanner to classify waste.</p>";
        return;
    }

    scans.forEach((scan) => {
        const item = document.createElement("div");
        item.className = "history-item";

        const category = document.createElement("h3");
        category.textContent = scan.category || "Unknown";

        const confidence = document.createElement("p");
        confidence.textContent = "Confidence: " + (scan.confidence ?? "N/A");

        const date = document.createElement("p");
        date.textContent = "Date: " + (scan.date || "Not available");

        item.append(category, confidence, date);
        historyList.appendChild(item);
    });
}

clearHistoryButton.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your scan history?")) {
        localStorage.removeItem("ecovisionHistory");
        displayHistory();
    }
});

displayHistory();
