import React, { useState } from 'react'
import $ from 'jquery'
import axios from 'axios';

const Add_Testimonials = () => {
    const [data, setData] = useState({
        is_active: 1,
        rating: 1,
    });

    const setVal = (e) => {
        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }
    const handleFile = (e) => {
        setData((prev) => ({ ...prev, [e.target.name]: e.target.files[0] }));
    }
    const setRadio = (e) => {
        if (e.target.checked === true) {
            setData((prev) => ({ ...prev, is_active: '1' }));
        } else {
            setData((prev) => ({ ...prev, is_active: '0' }));
        }
    }
    
    const AddTestimonial = async (e) => {
        e.preventDefault();
        console.log(data)
        if (data.name != '' && data.image != '' && data.comment != '' && data.rating != '' && data.profession != '') {
            e.preventDefault();
            await axios.post('https://beta.e-square.co.uk:3003/add-testimonails', data, { headers: { "Content-Type": "multipart/form-data",'Auth' : localStorage.getItem('accessToken') } }).then(res => {
                if (res.data.status == '200') {
                    $('.msg-box').removeClass('red')
                    $('.msg-box').addClass('green').text(res.data.message);
                    $('#add-cat input').val('');
                    $('#add-cat textarea').val('');
                    setData({
                        is_active: '1',
                    })
                } else {
                    $('.msg-box').removeClass('green')
                    $('.msg-box').addClass('red').text(res.data.message);
                }
            })
        } else {
            $('.msg-box').text('Some Fields Are Empty')
            $('.msg-box').addClass('red')
        }
    }

    return (<div className="container-fluid">

        {/* start page title */}
        <div className="row">
            <div className="col-12">
                <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                    <h4 className="mb-sm-0 font-size-18"> Add Category </h4>
                </div>
            </div>
        </div>
        {/* end page title */}
        <form onSubmit={AddTestimonial} id="add-cat">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="card">
                        <div className="card-body">
                            <div className="msg-box"> Lorem Ipsum </div>
                            <h4 className="card-title mb-4"> Add Category </h4>
                            <div className="mb-3">
                                <label htmlFor="formrow-firstname-input" className="form-label">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    onChange={setVal}
                                    className="form-control"
                                    id="formrow-firstname-input"
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="formrow-firstname-input" className="form-label">
                                    Profession
                                </label>
                                <input
                                    type="text"
                                    name="profession"
                                    onChange={setVal}
                                    className="form-control"
                                    id="formrow-firstname-input"
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="formrow-firstname-input" className="form-label">
                                    Comment
                                </label>
                                <textarea
                                    name="comment"
                                    onChange={setVal}
                                    className="form-control"
                                    id="formrow-firstname-input"
                                ></textarea>
                            </div>
                            <div className="col-lg-4">
                                <div className="mb-3">
                                    <label htmlFor="formrow-firstname-input" className="form-label">
                                        Image
                                    </label>
                                    <input
                                        type="file"
                                        name="image"
                                        onChange={handleFile}
                                        className="form-control"
                                        id="formrow-firstname-input"
                                        placeholder="Enter Your First Name"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="formrow-firstname-input" className="form-label">
                                        Rating
                                    </label>
                                    <select
                                        type="file"
                                        name="rating"
                                        onChange={setVal}
                                        className="form-control"
                                        id="formrow-firstname-input"
                                        placeholder="Enter Your First Name"
                                    >
                                        <option value={1}>1</option>
                                        <option value={2}>2</option>
                                        <option value={3}>3</option>
                                        <option value={4}>4</option>
                                        <option value={5}>5</option>
                                    </select>
                                </div>
                                <div className="col-lg-12">
                                    <div className="form-check form-switch form-switch-lg mb-3" dir="ltr">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            id="SwitchCheckSizelg"
                                            onClick={setRadio}
                                            defaultChecked
                                        />
                                        <label className="form-check-label" htmlFor="SwitchCheckSizelg">

                                            Publish
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <button type="submit" className="btn btn-primary w-md">

                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    </div>

    )
}

export default Add_Testimonials