import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const OrderManagement = () => {
    const [orderData, setOrderData] = useState({
        order_completion_rate: 0
    });

    const [completionChartData, setCompletionChartData] = useState({
        labels: ['Completed', 'Pending'],
        datasets: []
    });

    useEffect(() => {
        const fetchOrderData = async () => {
            try {
                const completionResponse = await axios.get('https://beta.e-square.co.uk:3003/order-management', { headers: { 'Auth': localStorage.getItem('accessToken') } });
                const fulfillmentResponse = await axios.get('https://beta.e-square.co.uk:3003/fulfillment-time', { headers: { 'Auth': localStorage.getItem('accessToken') } });

                setOrderData({
                    order_completion_rate: completionResponse.data.order_completion_rate,
                });

                setCompletionChartData({
                    labels: ['Completed', 'Pending'],
                    datasets: [
                        {
                            data: [completionResponse.data.order_completion_rate, 100 - completionResponse.data.order_completion_rate],
                            backgroundColor: ['rgba(75, 192, 192, 1)', 'rgba(255, 99, 132, 1)'],
                            hoverBackgroundColor: ['rgba(75, 192, 192, 0.7)', 'rgba(255, 99, 132, 0.7)']
                        }
                    ]
                });
            } catch (error) {
                console.error('Error fetching order management data:', error);
            }
        };

        fetchOrderData();
    }, []);

    return (
        <div class="order-management">
            <h2 class="order-title">Order Management</h2>
            <div class="order-summary">
                <div class="order-item">
                    <span class="order-label">Order Completion Rate:</span>
                    <span class="order-value">{orderData.order_completion_rate}%</span>
                </div>
            </div>
            <h3 class="completion-chart-title">Order Completion Rate Chart:</h3>
            <div class="order-chart-container">
                <Doughnut data={completionChartData}/>
            </div>
        </div>
    );
};

export default OrderManagement;
