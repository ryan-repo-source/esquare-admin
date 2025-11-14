import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import "datatables.net-dt/css/jquery.dataTables.min.css";
import $ from 'jquery';

const Users = () => {
    const navigate = useNavigate();
    const tableRef = useRef();
    const { role } = useParams();
    const [users, setUsers] = useState([]);
    const [approvalFilter, setApprovalFilter] = useState(null);

    // Initialize DataTable plugin
    useEffect(() => {
        $.DataTable = require('datatables.net');
    }, []);

    // Fetch users when role or approvalFilter changes
    useEffect(() => {
        fetchUsers();
    }, [role, approvalFilter]);

    // Fetch user data from the API
    const fetchUsers = async () => {
        try {
            const response = await axios.get('https://beta.e-square.co.uk:3003/users', {
                headers: { Auth: localStorage.getItem('accessToken') },
            });
            const filteredData = response.data
                .filter(user => {
                    if (approvalFilter !== null) {
                        return user.role === Number(role) && user.approved === approvalFilter;
                    }
                    return user.role === Number(role);
                })
                .map(user => [
                    user.id,
                    `${user.first_name} ${user.last_name}`,
                    user.email,
                    user.phone,
                    user.role === 2 ? 'Supplier' : 'Buyer',
                    renderActions(user),
                ]);
            setUsers(filteredData);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    // Handle user approval toggle
    const toggleApproval = async (id, isApproved) => {
        const approvalStatus = isApproved ? 1 : 0;
        try {
            await axios.put(
                `https://beta.e-square.co.uk:3003/approve-sup/${id}/${approvalStatus}`,
                'ADMIN',
                { headers: { Auth: localStorage.getItem('accessToken') } }
            );
            fetchUsers();
        } catch (error) {
            console.error('Error toggling approval:', error);
        }
    };

    // Handle user deletion
    const deleteUser = async id => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await axios.delete(`https://beta.e-square.co.uk:3003/deluser/${id}`, {
                    headers: { Auth: localStorage.getItem('accessToken') },
                });
                fetchUsers();
            } catch (error) {
                console.error('Error deleting user:', error);
            }
        }
    };

    // Render action buttons for each user
    const renderActions = user => {
        return `
            <span class="btn btn-outline-secondary btn-sm edit" data-id="${user.id}">
                <i class="fas fa-pencil-alt"></i>
            </span>
            <span class="btn btn-outline-danger ml-2 btn-sm delete" data-id="${user.id}">
                <i class="fas fa-trash-alt"></i>
            </span>
            ${user.role === 2
                ? `<div class="form-check form-switch form-switch-lg d-inline-block" dir="ltr">
                        <input class="form-check-input toggle-approval" type="checkbox" ${user.approved === 1 ? 'checked' : ''
                } data-id="${user.id}">
                        <label class="form-check-label">Approve</label>
                       </div>`
                : ''
            }
        `;
    };

    // Initialize DataTable when users data changes
    useEffect(() => {
        if (users.length) {
            const table = $(`#table1`).DataTable({
                data: users,
                columns: [
                    { title: 'ID#' },
                    { title: 'Name' },
                    { title: 'Email' },
                    { title: 'Phone' },
                    { title: 'Role' },
                    { title: 'Actions' },
                ],
                destroy: true,
                searching: true,
            });

            return () => table.destroy();
        }
    }, [users]);

    // Attach event listeners for action buttons
    useEffect(() => {
        const interval = setInterval(() => {
            $('.edit').off('click').on('click', function () {
                navigate(`/admin/edituser/${$(this).data('id')}`);
            });

            $('.delete').off('click').on('click', function () {
                deleteUser($(this).data('id'));
            });

            $('.toggle-approval').off('click').on('click', function () {
                toggleApproval($(this).data('id'), $(this).is(':checked'));
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [users]);

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-12">
                    <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                        <h4 className="mb-sm-0 font-size-18">
                            {role === '0' ? 'User' : role === '2' ? 'Supplier' : 'Buyer'} Management
                        </h4>
                        <div className="page-title-right">
                            <Link className="btn btn-primary waves-effect waves-light" to="/admin/addUser">
                                Add New
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {role == 2 && (<div className="tab-btns">
                {['All', 'Approved', 'Pending'].map((label, index) => {
                    const filterValue = index === 0 ? null : index - 1;
                    return (
                        <span
                            key={label}
                            className={approvalFilter === filterValue ? 'active' : ''}
                            onClick={() => setApprovalFilter(filterValue)}
                        >
                            {label}
                        </span>
                    );
                })}
            </div>)}

            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-body">
                            <div className="table-responsive">
                                <span className="reload-tabl" onClick={fetchUsers}>
                                    <i className="fa-sharp fa-solid fa-arrow-rotate-right"></i>
                                </span>
                                <table
                                    className="table table-bordered"
                                    width="100%"
                                    id="table1"
                                    ref={tableRef}
                                ></table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Users;
