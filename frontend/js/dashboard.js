const scans = JSON.parse(localStorage.getItem("ecovisionHistory")) || [];

const totalScans = document.getElementById("totalScans");
const totalCategories = document.getElementById("totalCategories");
const chartCanvas = document.getElementById("wasteChart");
const noChartData = document.getElementById("noChartData");

const categories = ["Cardboard", "Glass", "Metal", "Paper", "Plastic", "Trash"];

const counts = categories.map(category =>
    scans.filter(scan =>
        (scan.category || "").toLowerCase() === category.toLowerCase()
    ).length
);

totalScans.textContent = scans.length;
totalCategories.textContent = counts.filter(count => count > 0).length;

if (scans.length > 0) {
    noChartData.style.display = "none";

    new Chart(chartCanvas, {
        type: "doughnut",
        data: {
            labels: categories,
            datasets: [{
                label: "Waste Scans",
                data: counts
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}
