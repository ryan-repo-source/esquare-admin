import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import "datatables.net-dt/css/jquery.dataTables.min.css";
import $ from 'jquery'

const Products_Listing = () => {
    const navigate = useNavigate();
    $.DataTable = require('datatables.net')
    const tableRef = useRef()
    const tableName = "table1"

    const [data, setProducts] = useState(null);
    // const [rolee, setRolee] = useState(0);
    useEffect(() => {
        GetProducts();
    }, []);

    function numberWithCommas(x) {
        return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }


    const GetProducts = async () => {
        await axios.get('https://beta.e-square.co.uk:3003/get-products', { headers: { 'Auth': localStorage.getItem('accessToken') } }).then(function (response) {
            console.log(response)
            let datas = [];
            response.data.data.map((el, key) => {
                datas.push([
                el.id, 
                `<img src='https://beta.e-square.co.uk/admin/backend/public/uploads/products/ath_${el.user_id}/${el.thumbnail}' />`,
                el.title,
                el.first_name + ' ' + el.last_name,
                '$'+numberWithCommas(el.price),
                // el.sale_count,
                `<span class="btn btn-outline-secondary btn-sm edit" edit_id="${el.id}"><i class="fas fa-pencil-alt"></i></span><span class="btn btn-outline-danger ml-2 btn-sm trash" delete_id="${el.id}"><i class="fas fa-trash-alt"></i></span>`]);
            })
            setProducts(datas);
        })
    }
    // Delete

    useEffect(() => {
        if (data !== null) {
            const table = $(`#${tableName}`).DataTable(
                {
                    data: data,
                    columns: [
                        { title: "ID#" },
                        { title: "Thumbnail" },
                        { title: "Title" },
                        { title: "Supplier" },
                        { title: "Price" },
                        // { title: "Sold" },
                        { title: "Actions" },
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
    }, [data])

    const DelProduct = async (id) => {
        if (window.confirm('Are you sure to delete this product.') === true) {
            await axios.delete(`https://beta.e-square.co.uk:3003/del-products/${id}`, {headers : {'Auth' : localStorage.getItem('accessToken')}}).then(function (response) {
                GetProducts();
            })
        }
    }

    useEffect(() => {
        setInterval(function () {
            $('[edit_id]').unbind().click(function () {
                navigate(`/admin/edit-product/${$(this).attr('edit_id')}`)
            })
            $('[delete_id]').unbind().click(function () {
                DelProduct($(this).attr('delete_id'));
            })
        }, 1000)
    })


    if (data === null) {
        return <div className='Loading' > Loading... </div>
    }
    return (<div className="container-fluid">

        {/* start page title */}
        <div className="row">
            <div className="col-12">
                <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                    <h4 className="mb-sm-0 font-size-18"> Products Management </h4>
                    <div className="page-title-right">
                        <ol className="breadcrumb m-0">
                            <li className="breadcrumb-item">

                                <a href="/admin"> Admin </a>
                            </li>
                            <li className="breadcrumb-item active"> Products </li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
        <div className="row">
            <div className="col-12">
                <div className="card">
                    <div className="card-body">
                        <div className="table-responsive productsss-lsit">
                            <table className="table table-bordered" width="100%" id={tableName} ref={tableRef}></table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


    )
}

export default Products_Listing