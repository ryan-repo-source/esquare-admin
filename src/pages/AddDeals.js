import React, { useState } from 'react';
import axios from 'axios';
import $ from 'jquery';

const AddDeals = () => {
    const [deal, setDeal] = useState({
        dealName: "",
        description: "",
        startDate: "",
        endDate: "",
        isActive: "1",
    });

    const setVal = (e) => {
        setDeal((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    const setRadio = (e) => {
        setDeal((prev) => ({ ...prev, isActive: e.target.checked ? '1' : '0' }));
    }

    const addDeal = async (e) => {
        e.preventDefault();
        await axios.post('https://beta.e-square.co.uk:3003/create-deals', deal, {
            headers: { 'Auth': localStorage.getItem('accessToken') }
        }).then((res) => {
            if (res.status === 200) {
                $('.msg-box').removeClass('red').addClass('green').text(res.data.message);
                setDeal({
                    dealName: "",
                    description: "",
                    startDate: "",
                    endDate: "",
                    isActive: "1",
                });
            } else {
                $('.msg-box').removeClass('green').addClass('red').text(res.data.message);
            }
        }).catch((err) => {
            console.error(err);
            $('.msg-box').removeClass('green').addClass('red').text('Error adding deal');
        });
    }

    return (
        <div className="container-fluid">
            {/* start page title */}
            <div className="row">
                <div className="col-12">
                    <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                        <h4 className="mb-sm-0 font-size-18">Add Deals</h4>
                    </div>
                </div>
            </div>
            {/* end page title */}
            <div className="row justify-content-center">
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-body">
                            <div className="msg-box"></div>
                            <h4 className="card-title mb-4">Add Deals</h4>
                            <form onSubmit={addDeal}>
                                <div className="row">
                                    <div className="col-lg-12">
                                        <div className="mb-3">
                                            <label htmlFor="dealName" className="form-label">
                                                Deal Name
                                            </label>
                                            <input
                                                type="text"
                                                name="dealName"
                                                value={deal.dealName}
                                                onChange={setVal}
                                                className="form-control"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <div className="mb-3">
                                            <label htmlFor="description" className="form-label">
                                                Description
                                            </label>
                                            <textarea
                                                name="description"
                                                value={deal.description}
                                                onChange={setVal}
                                                className="form-control"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <div className="mb-3">
                                            <label htmlFor="startDate" className="form-label">
                                                Start Date
                                            </label>
                                            <input
                                                type="date"
                                                name="startDate"
                                                value={deal.startDate}
                                                onChange={setVal}
                                                className="form-control"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <div className="mb-3">
                                            <label htmlFor="endDate" className="form-label">
                                                End Date
                                            </label>
                                            <input
                                                type="date"
                                                name="endDate"
                                                value={deal.endDate}
                                                onChange={setVal}
                                                className="form-control"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <div className="form-check form-switch form-switch-lg mb-3">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                id="SwitchCheckSizelg"
                                                onClick={setRadio}
                                                defaultChecked
                                            />
                                            <label
                                                className="form-check-label"
                                                htmlFor="SwitchCheckSizelg"
                                            >
                                                Publish
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <button type="submit" className="btn btn-primary w-md">
                                        Add
                                    </button>
                                </div>
                            </form>
                        </div>
                        {/* end card body */}
                    </div>
                </div>
                {/* end col */}
            </div>
        </div>
    );
}

export default AddDeals;
