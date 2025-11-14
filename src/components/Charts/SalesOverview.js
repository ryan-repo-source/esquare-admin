import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement, // Import BarElement
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

const SalesOverview = () => {
    const [salesData, setSalesData] = useState({
        total_sales: 0,
        total_revenue: 0,
        top_products: []
    });

    const [chartData, setChartData] = useState({
        totalSales: [],
        revenue: []
    });

    useEffect(() => {
        const fetchSalesData = async () => {
            try {
                const response = await axios.get('https://beta.e-square.co.uk:3003/sales-overview', { headers: { 'Auth': localStorage.getItem('accessToken') } });
                setSalesData(response.data);

                // Prepare data for charts
                setChartData({
                    totalSales: response.data.top_products.map(product => product.total_quantity_sold),
                    revenue: response.data.top_products.map(product => product.total_quantity_sold * 50) // Adjust as needed
                });
            } catch (error) {
                console.error('Error fetching sales data:', error);
            }
        };

        fetchSalesData();
    }, []);

    const salesChartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Sales Overview'
            }
        }
    };

    const salesChartData = {
        labels: salesData.top_products.map(product => `Product ${product.item_id}`),
        datasets: [
            {
                label: 'Total Sales',
                data: chartData.totalSales,
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderWidth: 1,
            },
            {
                label: 'Revenue',
                data: chartData.revenue,
                borderColor: 'rgba(255, 99, 132, 1)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderWidth: 1,
            }
        ]
    };

    return (
        <div class="sales-overview">
            <h2 class="sales-title">Sales Overview</h2>
            <div class="sales-summary">
                <div class="sales-item">
                    <span class="sales-label">Total Sales:</span>
                    <span class="sales-value">{salesData.total_sales}</span>
                </div>
                <div class="sales-item">
                    <span class="sales-label">Total Revenue:</span>
                    <span class="sales-value">${salesData.total_revenue}</span>
                </div>
            </div>
            <h3 class="top-products-title">Top Products:</h3>
            <div class="sales-chart-container">
                <Bar data={salesChartData} options={salesChartOptions} />
            </div>
        </div>

        // <div>
        //     <h2>Sales Overview</h2>
        //     <div>Total Sales: {salesData.total_sales}</div>
        //     <div>Total Revenue: ${salesData.total_revenue}</div>

        //     <h3>Top Products:</h3>
        //     <Bar data={salesChartData} options={salesChartOptions} />
        // </div>
    );
};

export default SalesOverview;
