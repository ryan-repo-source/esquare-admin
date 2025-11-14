import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Banner = () => {
    const [banner, setBanner] = useState([]);

    const getBanner = async () => {
        await axios.get(`https://beta.e-square.co.uk:3003/get-banner`, {headers : {'Auth' : localStorage.getItem('accessToken')}}).then(function (response) {
            setBanner(response.data);
        })
    }

    const DelBanner = async (id) => {
        if (window.confirm('Are you sure to delete this') === true) {
            await axios.delete(`https://beta.e-square.co.uk:3003/del-banner/${id}`, { headers: { 'Auth': localStorage.getItem('accessToken') } }).then(function (response) {
                getBanner();
            })
        }
    }

    useEffect(() => {
        getBanner();
    })

    if (Object.keys(banner).length === 0) {
        return <div className='Loading' > Loading... </div>
    } else {
        return (<div className="container-fluid">

            <div className="row">
                <div className="col-12">
                    <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                        <h4 className="mb-sm-0 font-size-18"> Banner Management </h4>
                        <Link
                            to="/admin/add-banner"
                            className="btn btn-primary waves-effect waves-light">
                            Add New
                        </Link>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table table-editable table-nowrap align-middle table-edits">
                                    <thead>
                                        <tr style={{ cursor: "pointer" }}>
                                            <th> ID </th> <th> Image </th> <th> Actions </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {banner.map((elem, key) => {
                                            return (
                                                <tr data-id={1} style={{ cursor: "pointer" }}>
                                                    <td style={{ width: 80 }}> {key + 1} </td>
                                                    <td> <img style={{ width: 150 }} src={`https://beta.e-square.co.uk/admin/backend/public/uploads/banner/${elem.image_path}`}/> </td>
                                                    {/* <td> {elem.title} </td> */}
                                                    <td style={{ width: 200 }}>
                                                        <Link
                                                            to={`/admin/banner/${elem.id}/edit`}
                                                            className="btn btn-outline-secondary btn-sm edit"
                                                            title="Edit"
                                                        ><i className="fas fa-pencil-alt" />
                                                        </Link>
                                                        <button className="btn btn-outline-danger ml-2 btn-sm trash" onClick={() => { DelBanner(elem.id) }} title="Edit">
                                                            <i className="fas fa-trash-alt" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        )
    }
}

export default Banner