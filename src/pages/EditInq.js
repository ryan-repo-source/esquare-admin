import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

const Inquiry = () => {
    const { id } = useParams();
    const [inq, setInq] = useState({});
    useEffect(() => {
        GetInq();
    }, [id]);

    const GetInq = async () => {
        await axios.get(`https://beta.e-square.co.uk:3003/get-inquiry/${id}`, {headers : {'Auth' : localStorage.getItem('accessToken')}}).then(function (response) {
            setInq(response.data);
        })
    }

    function format(date) {
        return date.replace('T', ' , ').replace('Z', '').slice(0, -4);
    }
    if (Object.keys(inq).length === 0) {
        return <div className='Loading' > Loading... </div>
    } else {
        return ( <div className="container-fluid">

                {/* start page title */}
                <div className="row">
                    <div className="col-12">
                        <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                            <h4 className="mb-sm-0 font-size-18"> Content Inquiries </h4>
                        </div>
                    </div>
                </div>
                {/* end page title */}
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card">
                            <div className="card-body">
                                <Link to="/admin/contact-inq" className='back-bnt'><i class='bx bx-arrow-back'></i> Back</Link>
                                <div className="table-responsive">
                                    <table className="table table-nowrap mb-0">
                                        <tbody>

                                            {inq[0].name != null ? (
                                                <tr>
                                                    <th scope="row"> Name : </th> <td> {inq[0].name} </td>
                                                </tr>
                                            ) : (
                                                false
                                            )}
                                            {inq[0].email != null ? (
                                                <tr>
                                                    <th scope="row"> Email : </th> <td> {inq[0].email} </td>
                                                </tr>
                                            ) : (
                                                false
                                            )}
                                            {inq[0].phone != null ? (
                                                <tr>
                                                    <th scope="row"> Phone : </th> <td> {inq[0].phone} </td>
                                                </tr>
                                            ) : (
                                                false
                                            )}
                                            {inq[0].created_at != null ? (
                                                <tr>
                                                    <th scope="row"> Submitted on : </th>
                                                    <td> {format(inq[0].created_at)} </td>
                                                </tr>
                                            ) : (
                                                false
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                {inq[0].message != null ? (
                                    <>

                                        <h4 className="card-title mb-3 mt-4"> Message </h4>
                                        <p className="text-muted"> {inq[0].message} </p>
                                    </>
                                ) : (
                                    false
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            )
}
}

            export default Inquiry