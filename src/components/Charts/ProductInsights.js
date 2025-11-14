import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function limitString(input, maxLength) {
    if (input.length > maxLength) {
        return input.slice(0, maxLength) + '...';
    }
    return input;
}

const ProductInsights = () => {
    const [productData, setProductData] = useState({
        best_products: [],
        worst_products: []
    });

    const [chartData, setChartData] = useState({
        bestSales: [],
        worstSales: []
    });

    useEffect(() => {
        const fetchProductData = async () => {
            try {
                const response = await axios.get('https://beta.e-square.co.uk:3003/product-insights', { headers: { 'Auth': localStorage.getItem('accessToken') } });
                setProductData(response.data);

                // Prepare chart data
                setChartData({
                    bestSales: response.data.best_products.map(product => product.total_sales),
                    worstSales: response.data.worst_products.map(product => product.total_sales),
                });
            } catch (error) {
                console.error('Error fetching product insights:', error);
            }
        };

        fetchProductData();
    }, []);

    const productChartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Best vs Worst Performing Products'
            }
        }
    };

    const productChartData = {
        labels: [
            ...productData.best_products.map(product => limitString(product.title, 15)),
            ...productData.worst_products.map(product => limitString(product.title, 15))
        ],
        datasets: [
            {
                label: 'Best Products (Sales)',
                data: chartData.bestSales,
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
            },
            {
                label: 'Worst Products (Sales)',
                data: chartData.worstSales,
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
            }
        ]
    };

    return (
        <div class="product-insights">
            <h2 class="product-title">Product Insights</h2>
            <div className='row'>
                <div className='col-md-12'>
                    <div class="product-performance">
                        <h3 class="chart-title">Best Performing Products:</h3>
                        <div class="chart-container">
                            <Bar data={productChartData} options={productChartOptions} />
                        </div>
                    </div>
                </div>
                <div className='col-md-12'>
                    <div class="product-table-container">
                        <h3 class="table-title">Best Performing Products (Table):</h3>
                        <table class="product-table">
                            <thead>
                                <tr>
                                    <th>Product Name</th>
                                    <th>Brand</th>
                                    <th>Total Sales</th>
                                    <th>Price</th>
                                    <th>Sale Count</th>
                                    <th>Thumbnail</th>
                                </tr>
                            </thead>
                            <tbody>
                                {productData.best_products.map(product => (
                                    <tr key={product.id}>
                                        <td>{product.title}</td>
                                        <td>{product.brand}</td>
                                        <td>{product.total_sales}</td>
                                        <td>${product.price}</td>
                                        <td>{product.sale_count}</td>
                                        <td><img src={`https://beta.e-square.co.uk/admin/backend/public/uploads/products/ath_${product.user_id}/${product.thumbnail}`} alt={product.title} width="50" /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div class="product-table-container">
                        <h3 class="table-title">Worst Performing Products (Table):</h3>
                        <table class="product-table">
                            <thead>
                                <tr>
                                    <th>Product Name</th>
                                    <th>Brand</th>
                                    <th>Total Sales</th>
                                    <th>Price</th>
                                    <th>Sale Count</th>
                                    <th>Thumbnail</th>
                                </tr>
                            </thead>
                            <tbody>
                                {productData.worst_products.map(product => (
                                    <tr key={product.id}>
                                        <td>{product.title}</td>
                                        <td>{product.brand}</td>
                                        <td>{product.total_sales}</td>
                                        <td>${product.price}</td>
                                        <td>{product.sale_count}</td>
                                        <td><img src={`https://beta.e-square.co.uk/admin/backend/public/uploads/products/ath_${product.user_id}/${product.thumbnail}`} alt={product.title} width="50" /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductInsights;
