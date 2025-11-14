import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Deals = () => {
    const [deals, setDeals] = useState([]);

    useEffect(() => {
        getDeals();
    }, []);

    const getDeals = async () => {
        try {
            const response = await axios.get('https://beta.e-square.co.uk:3003/get-deals', {
                headers: { 'Auth': localStorage.getItem('accessToken') }
            });
            setDeals(response.data);
        } catch (error) {
            console.error("Error fetching deals:", error);
        }
    };

    const deleteDeal = async (id) => {
        if (window.confirm('Are you sure to delete this deal?')) {
            try {
                await axios.delete(`https://beta.e-square.co.uk:3003/delete-deal/${id}`, {
                    headers: { 'Auth': localStorage.getItem('accessToken') }
                });
                getDeals();
            } catch (error) {
                console.error("Error deleting deal:", error);
            }
        }
    };

    if (deals.length === 0) {
        return <div className='Loading'>Loading...</div>;
    } else {
        return (
            <div className="container-fluid">
                {/* Start page title */}
                <div className="row">
                    <div className="col-12">
                        <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                            <h4 className="mb-sm-0 font-size-18">Deals Management</h4>
                            <Link
                                to="/admin/create-deals"
                                className="btn btn-primary waves-effect waves-light"
                            >
                                Add New
                            </Link>
                        </div>
                    </div>
                </div>
                {/* End page title */}
                <div className="row">
                    <div className="col-12">
                        <div className="card">
                            <div className="card-body">
                                <div className="table-responsive">
                                    <table className="table table-editable table-nowrap align-middle table-edits" id='Table_ID'>
                                        <thead>
                                            <tr style={{ cursor: "pointer" }}>
                                                <th>ID</th>
                                                <th>Deal Name</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {deals.map((deal, key) => (
                                                <tr key={deal.id} style={{ cursor: "pointer" }}>
                                                    <td data-field="id" style={{ width: 80 }}>
                                                        {key + 1}
                                                    </td>
                                                    <td data-field="name" style={{ width: "70%" }}>
                                                        {deal.deal_name}
                                                    </td>
                                                    <td>
                                                        {deal.is_active === 0 ? (
                                                            <span className="badge badge-pill badge-soft-danger font-size-11">
                                                                Inactive
                                                            </span>
                                                        ) : (
                                                            <span className="badge badge-pill badge-soft-success font-size-11">
                                                                Active
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td style={{ width: 150 }}>
                                                        <Link
                                                            to={`/admin/edit-deals/${deal.deal_id}`}
                                                            className="btn btn-outline-secondary btn-sm edit"
                                                            title="Edit"
                                                        >
                                                            <i className="fas fa-pencil-alt" />
                                                        </Link>
                                                        <button
                                                            onClick={() => deleteDeal(deal.deal_id)}
                                                            className="btn btn-outline-danger ml-2 btn-sm trash"
                                                            title="Delete"
                                                        >
                                                            <i className="fas fa-trash-alt" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
};

export default Deals;
