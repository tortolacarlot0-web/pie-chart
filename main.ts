<!DOCTYPE html >
    <html lang="en" >
        <head>
        <meta charset="UTF-8" >
            <meta name="viewport" content = "width=device-width, initial-scale=1.0" >
                <title>Monthly Incident Breakdown < /title>
                    < !--Load Tailwind CSS-- >
                        <script src="https://cdn.tailwindcss.com" > </script>
                            < !--Load Chart.js for the pie chart-- >
                                <script src= "https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js" > </script>
                                    < style >
                                    /* Custom font for a modern look */
                                    body {
    font - family: 'Inter', sans - serif;
}
</style>
    < /head>
    < body class="bg-gray-50 p-4 sm:p-8 min-h-screen flex items-start justify-center" >

        <div class="w-full max-w-2xl bg-white shadow-xl rounded-xl p-6 md:p-8" >
            <h1 class="text-3xl font-extrabold text-gray-800 mb-2 border-b pb-2" > November 2025 Incident Breakdown < /h1>
                < p class="text-gray-500 mb-6" > Visual summary of 17 incidents by problem type.< /p>

                    < !--Chart Container-- >
                        <div class="relative h-96 w-full p-4 bg-gray-50 rounded-lg shadow-inner" >
                            <canvas id="incidentPieChart" > </canvas>
                                < /div>

                                < !--Legend / Summary List-- >
                                    <div class="mt-8" >
                                        <h2 class="text-xl font-semibold text-gray-700 mb-4" > Problem Categories < /h2>
                                            < ul id = "legendList" class="space-y-3" >
                                                <!--List items will be populated by JavaScript-- >
                                                    </ul>
                                                    < /div>
                                                    < /div>

                                                    < script >
                                                    document.addEventListener('DOMContentLoaded', () => {
                                                        const incidentData = {
                                                            'Internet Problem': 6,
                                                            'Audio Problem': 4,
                                                            'PC Problem': 3,
                                                            'Overlooked Schedule': 1,
                                                            'Zoom Problem': 1,
                                                            'Camera Problem': 1,
                                                            'Wrong Material': 1
                                                        };

                                                        const labels = Object.keys(incidentData);
                                                        const dataCounts = Object.values(incidentData);
                                                        const totalIncidents = dataCounts.reduce((sum, count) => sum + count, 0);

                                                        // Define colors for the chart slices
                                                        const colors = [
                                                            '#EF4444', // Red 500 (Internet - highest priority)
                                                            '#F59E0B', // Amber 500 (Audio)
                                                            '#10B981', // Emerald 500 (PC)
                                                            '#3B82F6', // Blue 500 (Schedule)
                                                            '#8B5CF6', // Violet 500 (Zoom)
                                                            '#EC4899', // Pink 500 (Camera)
                                                            '#14B8A6'  // Teal 500 (Material)
                                                        ];

                                                        const ctx = document.getElementById('incidentPieChart').getContext('2d');

                                                        const incidentPieChart = new Chart(ctx, {
                                                            type: 'pie',
                                                            data: {
                                                                labels: labels,
                                                                datasets: [{
                                                                    data: dataCounts,
                                                                    backgroundColor: colors,
                                                                    borderColor: '#ffffff',
                                                                    borderWidth: 2,
                                                                    hoverOffset: 8
                                                                }]
                                                            },
                                                            options: {
                                                                responsive: true,
                                                                maintainAspectRatio: false,
                                                                plugins: {
                                                                    legend: {
                                                                        display: true,
                                                                        position: 'bottom',
                                                                        labels: {
                                                                            padding: 20,
                                                                            font: {
                                                                                family: 'Inter',
                                                                                size: 14
                                                                            }
                                                                        }
                                                                    },
                                                                    title: {
                                                                        display: false, // Already in H1
                                                                    },
                                                                    tooltip: {
                                                                        callbacks: {
                                                                            label: function (context) {
                                                                                const label = context.label || '';
                                                                                const value = context.parsed;
                                                                                const percentage = ((value / totalIncidents) * 100).toFixed(1) + '%';
                                                                                return `${label}: ${value} (${percentage})`;
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        });

                                                        // Dynamically generate the list for clearer summary
                                                        const legendList = document.getElementById('legendList');
                                                        labels.forEach((label, index) => {
                                                            const count = dataCounts[index];
                                                            const percentage = ((count / totalIncidents) * 100).toFixed(1) + '%';
                                                            const color = colors[index];

                                                            const listItem = document.createElement('li');
                                                            listItem.className = 'flex items-center p-3 rounded-lg bg-gray-100 shadow-sm';
                                                            listItem.innerHTML = `
                    <span class="w-4 h-4 rounded-full mr-3" style="background-color: ${color};"></span>
                    <span class="font-medium text-gray-700 w-1/2">${label}</span>
                    <span class="text-sm text-gray-500 flex-grow text-right">${count} Incidents</span>
                    <span class="text-lg font-bold ml-4 text-gray-800">${percentage}</span>
                `;
                                                            legendList.appendChild(listItem);
                                                        });
                                                    });
</script>
    < /body>
    </html>basic.forever(function () {
	
})
