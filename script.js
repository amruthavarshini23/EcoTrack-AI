
let chart = null;

// Calculate Carbon Footprint
function calculateFootprint() {

    let travel = parseFloat(document.getElementById("travel").value) || 0;
    let electricity = parseFloat(document.getElementById("electricity").value) || 0;
    let flights = parseFloat(document.getElementById("flights").value) || 0;
    let food = document.getElementById("food").value;

    let travelCarbon = travel * 0.21;
    let electricityCarbon = electricity * 0.5;
    let flightCarbon = flights * 250;
    let foodCarbon = (food === "nonveg") ? 500 : 200;

    let total =
        travelCarbon +
        electricityCarbon +
        flightCarbon +
        foodCarbon;

    let ecoScore = Math.max(0, 100 - Math.floor(total / 50));

    let trees = Math.ceil(total / 20);

    let level = "";
    let badge = "";
    let suggestion = "";

    if (total < 1000) {

        level = "🟢 Low";
        badge = "🏆 Eco Hero";
        suggestion = "Excellent! Keep following eco-friendly habits.";

    }

    else if (total < 3000) {

        level = "🟡 Moderate";
        badge = "🌿 Green Warrior";
        suggestion = "Reduce electricity usage and use public transport.";

    }

    else {

        level = "🔴 High";
        badge = "⚠ Need Improvement";
        suggestion = "Reduce flights and switch to renewable energy.";

    }

    document.getElementById("score").innerHTML = ecoScore;
    document.getElementById("trees").innerHTML = trees;
    document.getElementById("level").innerHTML = level;
    document.getElementById("badge").innerHTML = badge;
    document.getElementById("ai").innerHTML = suggestion;

    document.getElementById("result").innerHTML = `
        <h2>🌍 Carbon Footprint Report</h2>
        <h1>${total.toFixed(2)} kg CO₂/year</h1>
        <h3>${level}</h3>
        <h3>🌱 Eco Score: ${ecoScore}/100</h3>
        <h3>🌳 Trees Needed: ${trees}</h3>
        <p>💡 ${suggestion}</p>
    `;

    drawChart(
        travelCarbon,
        electricityCarbon,
        foodCarbon,
        flightCarbon
    );
}


// Doughnut Chart
function drawChart(travel, electricity, food, flights) {

    let ctx = document.getElementById("myChart");

    if (!ctx) return;

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: [
                "Travel",
                "Electricity",
                "Food",
                "Flights"
            ],

            datasets: [{
                data: [
                    travel,
                    electricity,
                    food,
                    flights
                ],

                backgroundColor: [
                    "#00c853",
                    "#2196F3",
                    "#FFC107",
                    "#F44336"
                ],

                borderWidth: 2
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


// Dark Mode
function toggleTheme() {

    document.body.classList.toggle("dark-mode");

}

