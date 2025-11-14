import React, { useEffect, useState } from 'react';
import axios from 'axios';
import $ from 'jquery';
import { useParams } from 'react-router-dom';

const EditDeals = () => {
    const { id } = useParams(); // Get the deal ID from the URL
    const [deal, setDeal] = useState(null);

    // Fetch deal data when the component mounts
    useEffect(() => {
        const fetchDeal = async () => {
            try {
                const response = await axios.get(`https://beta.e-square.co.uk:3003/deals/${id}`, {
                    headers: { 'Auth': localStorage.getItem('accessToken') },
                });
                if (response.data) {
                    setDeal({
                        dealName: response.data.deal_name,
                        description: response.data.description,
                        startDate: response.data.start_date.split('T')[0], // Format date
                        endDate: response.data.end_date.split('T')[0], // Format date
                        isActive: response.data.is_active,
                    });
                }
            } catch (error) {
                console.error("Error fetching deal data:", error);
                $('.msg-box').removeClass('green').addClass('red').text('Error fetching deal data');
            }
        };

        fetchDeal();
    }, [id]);

    const setVal = (e) => {
        setDeal((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    const setRadio = (e) => {
        setDeal((prev) => ({ ...prev, isActive: e.target.checked ? '1' : '0' }));
    }

    const editDeal = async (e) => {
        e.preventDefault();
        await axios.put(`https://beta.e-square.co.uk:3003/deals/${id}`, deal, {
            headers: { 'Auth': localStorage.getItem('accessToken') },
        }).then((res) => {
            if (res.data.status === '200') {
                $('.msg-box').removeClass('red').addClass('green').text(res.data.message);
            } else {
                $('.msg-box').removeClass('green').addClass('red').text(res.data.message);
            }
        }).catch((err) => {
            console.error(err);
            $('.msg-box').removeClass('green').addClass('red').text('Error updating deal');
        });
    }
    if(deal === null){
        return <div className='Loading'></div>
    }
    return (
        <div className="container-fluid">
            {/* start page title */}
            <div className="row">
                <div className="col-12">
                    <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                        <h4 className="mb-sm-0 font-size-18">Edit Deal</h4>
                    </div>
                </div>
            </div>
            {/* end page title */}
            <div className="row justify-content-center">
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-body">
                            <div className="msg-box"></div>
                            <h4 className="card-title mb-4">Edit Deal</h4>
                            <form onSubmit={editDeal}>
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
                                                defaultChecked={deal.isActive == 1}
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
                                        Update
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

export default EditDeals;
