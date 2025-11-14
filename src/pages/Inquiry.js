import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios';
import "datatables.net-dt/css/jquery.dataTables.min.css";
import $ from 'jquery'
import { useNavigate } from 'react-router-dom';

const Inquiry = () => {

    const [inq, setInq] = useState({});
    const navigate = useNavigate();
    $.DataTable = require('datatables.net')
    const tableRef = useRef()
    const tableName = "table1"

    useEffect(() => {
        GetInq();
    }, []);

    useEffect(() => {
        if (Object.keys(inq).length !== 0) {
            const table = $(`#${tableName}`).DataTable(
                {
                    data: inq,
                    columns: [
                        { title: "ID#" },
                        { title: "Name" },
                        { title: "Email" },
                        { title: "Phone" },
                        { title: "Message" },
                        { title: "Date" },
                        { title: "Action" },
                    ],
                    destroy: true,  // I think some clean up is happening here
                    searching: true,
                }
            )
            // Extra step to do extra clean-up.
            return function () {
                console.log("Table destroyed")
                table.destroy()
            }
        }
    }, [inq])

    const GetInq = async () => {
        await axios.get('https://beta.e-square.co.uk:3003/get-inq', { headers: { 'Auth': localStorage.getItem('accessToken') } }).then(function (response) {
            let data = [];
            response.data.map((el) => {
                data.push([
                el.id, 
                el.name,
                el.email,
                el.phone,
                el.message,
                format(el.created_at),
                `<span class="btn btn-outline-secondary btn-sm edit" edit_id="${el.id}"><i class="fas fa-eye"></i></span><span class="btn btn-outline-danger ml-2 btn-sm trash" delete_id="${el.id}"><i class="fas fa-trash-alt"></i></span>${el.role === 2 ? `<div class="form-check form-switch form-switch-lg d-inline-block" dir="ltr"><input class="form-check-input" type="checkbox" ${el.approved === 1 ? 'checked' : false} app_id="${el.id}"><label class="form-check-label" for="SwitchCheckSizelg">Approve</label></div>` : ''}`]);
            })
            setInq(data);
            console.log(response.data);
        })
    }
    const DelInq = async (id) => {
        if (window.confirm('Are you sure to delete this') === true) {
            await axios.delete(`https://beta.e-square.co.uk:3003/del-inquiry/${id}`, { headers: { 'Auth': localStorage.getItem('accessToken') } }).then(function (response) {
                GetInq();
            })
        }
    }

    useEffect(() => {
        setInterval(function () {
            $('[edit_id]').unbind().click(function () {
                navigate(`/admin/view-inq/${$(this).attr('edit_id')}`)
            })
            $('[delete_id]').unbind().click(function () {
                DelInq($(this).attr('delete_id'));
            })
        }, 1000)
    })

    function format(date) {
        return date.replace('T', ' , ').replace('Z', '').slice(0, -4);
    }
    if (Object.keys(inq).length === 0) {
        return <div className='Loading' > Loading... </div>
    } else {
        return (<div className="container-fluid">

            {/* start page title */}
            <div className="row">
                <div className="col-12">
                    <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                        <h4 className="mb-sm-0 font-size-18"> Content Inquiries </h4>
                    </div>
                </div>
            </div>
            {/* end page title */}
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-body">
                            <div className="table-responsive bnt-22">
                                <table className="table table-bordered" width="100%" id={tableName} ref={tableRef}></table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        )
    }
}

export default Inquiry