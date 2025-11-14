import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios';
import { useParams } from 'react-router-dom';


const Order_Invoice = () => {
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    function numberWithCommas(x) {
        return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    const [data, setData] = useState(null);
    const [products, setProducts] = useState(null);
    const GetProducts = async () => {
        await axios.get('https://beta.e-square.co.uk:3003/get-products', { headers: { 'Auth': localStorage.getItem('accessToken') } }).then(function (response) {
            setProducts(response.data.data);
        })
    }
    const GetInvoice = (id) => {
        axios.get(`https://beta.e-square.co.uk:3003/get-orders-single/${id}`, { headers: { 'Auth': localStorage.getItem('accessToken') } }).then((resp) => {
            let order = resp.data;
            axios.get(`https://beta.e-square.co.uk:3003/get-orders-items/${id}`, { headers: { 'Auth': localStorage.getItem('accessToken') } }).then((res) => {
                setData({ order: order[0], order_items: res.data });
            })
        })

    }

    const updateOrderStatus = () => {
        if (!status) {
            alert('Please select an order status');
            return;
        }
        setLoading(true);
        axios.put(`https://beta.e-square.co.uk:3002/update-order-status/${id}`, {
            order_status: status
        }, {
            headers: { 'Auth': localStorage.getItem('accessToken') }
        })
            .then((response) => {
                console.log('Status Update Response:', response.data);
                GetInvoice(id);
            })
            .catch((error) => {
                console.error('Error updating order status:', error);
                alert('Failed to update order status.');
            })
            .finally(() => {
                setLoading(false);
            });
    };

    const getStatusClass = (status, paymentStatus) => {
        if (paymentStatus === 0) return "not-paid"; // Not Paid

        switch (status) {
            case "pending":
                return "pending";
            case "shipped":
                return "shipped";
            case "completed":
                return "completed";
            case "cancelled":
                return "cancelled";
            default:
                return "default-status";
        }
    };


    useEffect(() => {
        GetInvoice(id);
        GetProducts();
    }, [id])

    if (products === null) {
        return <div className='Loading'></div>
    }
    return (
        <section className="user-area">
            <div className="container-fluid">
                <div className="row justify-content-end">
                    <div className="col-md-12 p-0">
                        <div className='invoice-popup open'>
                            <div className="card">
                                <div className="card-body mx-4">
                                    {
                                        data === null ? <div className='Loading'></div> : <>
                                            {(() => {
                                                const statusText = data.order.payment_status === 0 ? "Not Paid" : data.order.order_status;
                                                const statusClass = getStatusClass(data.order.order_status, data.order.payment_status);
                                                return <p className="my-3 mb-4" style={{ fontSize: 30 }}>{data.order.order_number} <span>Status: <b className={`status-label ${statusClass}`}>{statusText}</b></span></p>
                                            })()}
                                            <div className="update-order-status">
                                                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                                                    <option value="" hidden>{data.order.order_status}</option>
                                                    <option value="pending">Pending</option>
                                                    <option value="shipped">Shipped</option>
                                                    <option value="completed">Completed</option>
                                                    <option value="cancelled">Cancelled</option>
                                                </select>
                                                <button onClick={updateOrderStatus} className={`btn-update ${loading && "loadin"}`}>Update</button>
                                            </div>
                                            <div className="row">
                                                <ul className="list-unstyled col-md-4">
                                                    <li className="text-black">Buyer Name: <b> {data.order.billing_first_name + ' ' + data.order.billing_last_name}</b></li>
                                                    <li className="text-black">contact: <b> {data.order.billing_contact}</b></li>
                                                    <li className="text-black">email: <b> {data.order.billing_email}</b></li>
                                                    <li className="text-black">country: <b> {data.order.billing_country}</b></li>
                                                </ul>
                                                <ul className="list-unstyled col-md-4">
                                                    <li className="text-black">address: <b> {data.order.billing_address1}</b></li>
                                                    <li className="text-black">state: <b> {data.order.billing_state}</b></li>
                                                    <li className="text-black">city: <b> {data.order.billing_city}</b></li>
                                                    <li className="text-black">Zip: <b> {data.order.billing_zipcode}</b></li>
                                                </ul>
                                                <ul className="list-unstyled col-md-4">
                                                    <li className="text-black">Discount: <b> {data.order.coupon}%</b></li>
                                                    <li className="text-black">shipping: <b> ${numberWithCommas(data.order.shipping)}</b></li>
                                                    <li className="text-black">subtotal: <b> ${numberWithCommas(data.order.subtotal)}</b></li>
                                                    <li className="text-black">total: <b> ${numberWithCommas(data.order.total)}</b></li>
                                                </ul>
                                            </div>
                                            <div className="table-responsive">
                                                {data.order_items.length !== 0 ? <table className="table border">
                                                    <thead>
                                                        <tr>
                                                            <th>Item</th>
                                                            <th>Quantity</th>
                                                            <th>Unit Price</th>
                                                            <th>Sub Price</th>
                                                            <th>Tracking Code</th>
                                                            <th>Label</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {
                                                            data.order_items.map((cart) => {
                                                                return <>
                                                                    {
                                                                        products.filter((elem) => {
                                                                            return elem.id === cart.item_id;
                                                                        }).map((elem) => {
                                                                            const shipment_data = JSON.parse(cart.shipment_data);
                                                                            return <tr className="space">
                                                                                <td className="col-md-4">
                                                                                    <div className="row">
                                                                                        <div className="table-space">
                                                                                            <div className="row align-items-center">
                                                                                                <div className="col-lg-3 no-padding">
                                                                                                    <div className="product-img">
                                                                                                        <img src={`https://beta.e-square.co.uk/admin/backend/public/uploads/products/ath_${elem.user_id}/${elem.thumbnail}`} className="img-fluid" alt="img" />
                                                                                                    </div>
                                                                                                </div>
                                                                                                <div className="col-lg-9 no-space">
                                                                                                    <h3>{elem.title}</h3>
                                                                                                    <div className='variants-crt m-0'>
                                                                                                        {cart.variations &&
                                                                                                            (() => {
                                                                                                                let variant = JSON.parse(cart.variations);
                                                                                                                return Object.keys(variant).map((ver) => {
                                                                                                                    return <h4>{ver}: <span>{variant[ver]}</span></h4>
                                                                                                                })
                                                                                                            })()
                                                                                                        }
                                                                                                    </div>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </td>
                                                                                <td>
                                                                                    <h4 className='m-0'>{cart.quantity}</h4>
                                                                                </td>
                                                                                <td>
                                                                                    <h4 className='m-0'>${numberWithCommas(cart.price)}</h4>
                                                                                </td>
                                                                                <td>
                                                                                    <h4 className='m-0'>${numberWithCommas(cart.price * cart.quantity)}</h4>
                                                                                </td>
                                                                                <td>
                                                                                    {shipment_data?.tracking_codes?.length > 0 && shipment_data?.tracking_urls?.length > 0 ? (
                                                                                        <>
                                                                                            <h4>{shipment_data.tracking_codes[0]}</h4>
                                                                                            <a href={shipment_data.tracking_urls[0]} target='_blank' rel='noopener noreferrer' className='btn-new'>
                                                                                                Track
                                                                                            </a>
                                                                                        </>
                                                                                    ) : (
                                                                                        <p className='text-muted small'>No tracking info available</p>
                                                                                    )}
                                                                                </td>
                                                                                <td>
                                                                                    {shipment_data?.saved_file_path ? (
                                                                                        <a href={`https://beta.e-square.co.uk/admin/backend/label_storage/${shipment_data.saved_file_path}`}
                                                                                            target='_blank' rel='noopener noreferrer' className='btn-new'>
                                                                                            View Label
                                                                                        </a>
                                                                                    ) : (
                                                                                        <p className='text-muted small'>No label available</p>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                        })
                                                                    }
                                                                </>
                                                            })
                                                        }
                                                    </tbody>
                                                </table> : <div className='notfound cart-not text-center'>
                                                    <img src='images/cart-empty.png' />
                                                    <h2>No items in cart</h2>
                                                </div>}
                                            </div>
                                        </>
                                    }

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Order_Invoice