// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Find the canvas element for our chart
    const ctx = document.getElementById('revenueChart');

    // Check if the element exists before creating the chart
    // This prevents errors on pages that don't have the chart
    if (ctx) {
        const revenueChart = new Chart(ctx, {
            type: 'line', // Type of chart: line, bar, pie, etc.
            data: {
                labels: ['2020', '2021', '2022', '2023', '2024'],
                datasets: [
                    {
                        label: 'Revenue (in Millions USD)',
                        data: [12, 19, 25, 35, 48], // Example revenue data
                        borderColor: 'rgba(75, 192, 192, 1)',
                        backgroundColor: 'rgba(75, 192, 192, 0.2)',
                        fill: true,
                        tension: 0.4 // Makes the line curved
                    },
                    {
                        label: 'Profit (in Millions USD)',
                        data: [2, 5, 9, 15, 22], // Example profit data
                        borderColor: 'rgba(255, 99, 132, 1)',
                        backgroundColor: 'rgba(255, 99, 132, 0.2)',
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Company Financial Performance'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            // Format y-axis labels to include '$' and 'M'
                            callback: function(value, index, values) {
                                return '$' + value + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    // --- Job Application Form Validation ---
    const jobForm = document.getElementById('jobApplicationForm');

    if (jobForm) {
        jobForm.addEventListener('submit', function (event) {
            // Prevent the form from submitting the default way
            event.preventDefault();
            event.stopPropagation();

            // Check if the form is valid
            if (jobForm.checkValidity()) {
                // If valid, show success message
                alert('Submitted Successfully');
                
                // Reset the form and remove validation classes
                jobForm.reset();
                jobForm.classList.remove('was-validated');
            } else {
                // If not valid, add Bootstrap's validation classes to show feedback
                jobForm.classList.add('was-validated');
            }
        }, false);
    }

});