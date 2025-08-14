const tooltipTitleCallback = {
    plugins: {
        tooltip: {
            callbacks: {
                title: function (tooltipItems) {
                    const item = tooltipItems[0];
                    let label = item.chart.data.labels[item.dataIndex];
                    if (Array.isArray(label)) {
                        return label.join(' ');
                    }
                    return label;
                }
            }
        },
        legend: {
            labels: {
                font: {
                    family: 'Cairo',
                    size: 14
                }
            }
        }
    }
};

const challengesCtx = document.getElementById('challengesChart').getContext('2d');
new Chart(challengesCtx, {
    type: 'bar',
    data: {
        labels: ['الملل وفقدان التركيز', ['صعوبة طرح الأسئلة', 'والحصول على رد']],
        datasets: [{
            label: 'نسبة الطلاب',
            data: [75, 55],
            backgroundColor: ['#00A9E0', '#F47B20'],
            borderColor: ['#0033A0', '#C15800'],
            borderWidth: 2,
            borderRadius: 8,
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                beginAtZero: true,
                ticks: {
                    callback: function (value) {
                        return value + '%'
                    },
                    font: { family: 'Cairo' }
                }
            },
            y: {
                ticks: { font: { family: 'Cairo', size: 14 } }
            }
        },
        ...tooltipTitleCallback
    }
});

const motivatorsCtx = document.getElementById('motivatorsChart').getContext('2d');
new Chart(motivatorsCtx, {
    type: 'doughnut',
    data: {
        labels: ['أسئلة وتدريبات يومية', 'مكافآت وجوائز', 'محتوى جديد'],
        datasets: [{
            label: 'أقوى المحفزات',
            data: [65, 25, 10],
            backgroundColor: ['#00A9E0', '#FFC20E', '#0033A0'],
            hoverOffset: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        ...tooltipTitleCallback
    }
});