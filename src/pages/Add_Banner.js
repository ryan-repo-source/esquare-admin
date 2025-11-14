import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import $ from 'jquery'

const Add_Banner = () => {
    const navigate = useNavigate();
    const [banner, setBanner] = useState({
        title: null,
        sub_title: null,
        button_name: null,
        button_link: "",
        description: null,
        image_path: "",
    });

    const setVal = (e) => {
        setBanner((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }
    const handleFile = (e) => {
        setBanner((prev) => ({ ...prev, [e.target.name]: e.target.files[0] }));
    }

    const UploadBann = (e) => {
        e.preventDefault();
        if(banner.title !== '' && banner.image_path !== ''){
            axios.post(`https://beta.e-square.co.uk:3003/add-banner`, banner, { headers: { "Content-Type": "multipart/form-data",'Auth' : localStorage.getItem('accessToken') } }).then((res) => {
                if (res.data.status == '200') {
                    $('.msg-box').removeClass('red')
                    $('.msg-box').addClass('green').text(res.data.message);
                    navigate('/admin/banner');
                } else {
                    $('.msg-box').removeClass('green')
                    $('.msg-box').addClass('red').text(res.data.message);
                }
            })
        }
    }

    return (
        <div className="container-fluid">

            {/* start page title */}
            <div className="row">
                <div className="col-12">
                    <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                        <h4 className="mb-sm-0 font-size-18"> Banner </h4>
                    </div>
                </div>
            </div>

            {/* end page title */}
            <form onSubmit={UploadBann}>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card">
                            <div className="card-body">
                                <div className="msg-box"> </div>
                                <h4 className="card-title mb-4">Add New Banner </h4>

                                {/* <div className="mb-3">
                                    <label htmlFor="formrow-firstname-input" className="form-label">
                                        Title
                                    </label>
                                    <input
                                        type="text"
                                        name="title"
                                        onChange={setVal}
                                        className="form-control"
                                        id="formrow-firstname-input"
                                        placeholder="Enter banner heading"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="formrow-firstname-input" className="form-label">
                                        Sub title
                                    </label>
                                    <input
                                        type="text"
                                        name="sub_title"
                                        onChange={setVal}
                                        className="form-control"
                                        id="formrow-firstname-input"
                                        placeholder="Enter sub title"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="formrow-firstname-input" className="form-label">
                                        Button Text
                                    </label>
                                    <input
                                        type="text"
                                        name="button_name"
                                        onChange={setVal}
                                        className="form-control"
                                        id="formrow-firstname-input"
                                        placeholder="Button Text"
                                    />
                                </div> */}
                                <div className="mb-3">
                                    <label htmlFor="formrow-firstname-input" className="form-label">
                                        Redirect To
                                    </label>
                                    <input
                                        type="text"
                                        name="button_link"
                                        onChange={setVal}
                                        className="form-control"
                                        id="formrow-firstname-input"
                                        placeholder="Button Link"
                                    />
                                </div>
                                {/* <div className="mb-3">
                                    <textarea
                                        id="description"
                                        name='description'
                                        onChange={setVal}
                                        className='form-control'
                                    />
                                </div> */}
                                <div>
                                    <button type="submit" className="btn btn-primary w-md">
                                        Submit
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="mb-3">
                            <label htmlFor="formrow-firstname-input" className="form-label">
                                Image
                            </label>
                            <input
                                type="file"
                                name="image_path"
                                onChange={handleFile}
                                className="form-control"
                                id="formrow-firstname-input"
                            />
                        </div>
                    </div>
                    {/* end col */}
                </div>
            </form>
        </div>
    )
}

export default Add_Banner