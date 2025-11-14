import { useLocation, useNavigate, Link } from 'react-router-dom'
import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios';
import $ from 'jquery'
import TimeAgo from '../components/TimeAgo'
const renderHTML = (escapedHTML) => React.createElement("div", { dangerouslySetInnerHTML: { __html: escapedHTML } });

const Header = () => {
    const [logo, setLogo] = useState("");
    const [notify, setNotifications] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsOpen(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);


    const getLogo = async () => {
        await axios.get('https://beta.e-square.co.uk:3003/getlogo', { headers: { 'Auth': localStorage.getItem('accessToken') } }).then(res => {
            setLogo(res.data[0].img_path);
        })
    }

    const Get_Not = async () => {
        try {
            const res = await axios.post('https://beta.e-square.co.uk:3002/get-notification', { user_id: JSON.parse(localStorage.getItem('user_data')).id }, { headers: { 'Auth': localStorage.getItem('accessToken') } });
            setNotifications(res.data);
        } catch (error) {
            console.log(error)
        }
    }
    const Not_Readed = async (id) => {
        try {
            const url = "https://beta.e-square.co.uk:3002/notify-read";
            const res = await axios.post(url, { user_id: JSON.parse(localStorage.getItem('user_data')).id, id: id, }, { headers: { 'Auth': localStorage.getItem('accessToken') } });
            setNotifications(res.data);
            setIsOpen(false);
        } catch (error) {
        }   
    }

    useEffect(() => {
        getLogo();
        Get_Not();
    }, [])


    const pathname = useLocation().pathname;
    const navigate = useNavigate();
    if (pathname === '/') return false;
    const Logout = () => {
        localStorage.removeItem('user_data');
        localStorage.removeItem('accessToken');
        setTimeout(function () {
            navigate('/admin/login');
        }, 1000);
    }

    return (<header id="page-topbar">
        <div className="navbar-header">
            <div className="d-flex">

                {/* LOGO */}
                <div className="navbar-brand-box">
                    <Link to="/admin" className="logo logo-dark">
                        <span className="logo-lg">
                            <img src={"https://beta.e-square.co.uk/admin/backend/public/uploads/" + logo} alt height={70} />
                        </span>
                    </Link>
                </div>
                <button
                    type="button"
                    className="btn btn-sm px-3 font-size-16 header-item waves-effect"
                    id="vertical-menu-btn"
                >
                    <i className="fa fa-fw fa-bars" />
                </button>
            </div>
            <div className="d-flex">
                <div className="dropdown d-inline-block" ref={dropdownRef}>
                    <button
                        type="button"
                        className="btn header-item noti-icon waves-effect"
                        id="page-header-notifications-dropdown"
                        onClick={toggleDropdown}
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                    >
                        <i className="bx bx-bell bx-tada" />
                        <span className="badge bg-danger rounded-pill">{notify && notify.filter(n => n.read_at === null).length}</span>
                    </button>
                    {isOpen && (
                        <div className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 show" aria-labelledby="page-header-notifications-dropdown">
                            <div className="p-3">
                                <div className="row align-items-center">
                                    <div className="col">
                                        <h6 className="m-0" key="t-notifications"> Notifications </h6>
                                    </div>
                                </div>
                            </div>
                            <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                                {
                                    notify && notify.length ? notify.map((item) => {
                                        return (
                                            <Link key={item.id} to={item.url} onClick={() => {Not_Readed(item.id)}} className={`text-reset notification-item ${!item.read_at && 'new'}`}>
                                                <div dangerouslySetInnerHTML={{ __html: item.data }} />
                                                <span className="t-min-ago">
                                                    <i className="mdi mdi-clock-outline" />
                                                    <TimeAgo date={item.created_at} />
                                                </span>
                                            </Link>
                                        );
                                    }) : <div className='notfound'>Not found</div>
                                }
                            </div>
                        </div>
                    )}
                </div>

                <div className="dropdown d-none d-lg-inline-block ms-1">
                    <button
                        type="button"
                        className="btn header-item noti-icon waves-effect"
                        data-bs-toggle="fullscreen"
                    >
                        <i className="bx bx-fullscreen" />
                    </button>
                </div>
                <div className="dropdown d-inline-block">
                    <button
                        type="button"
                        className="btn header-item waves-effect"
                        id="page-header-user-dropdown"
                        data-bs-toggle="dropdown"
                        aria-haspopup="true"
                        aria-expanded="false"
                    >
                        <img
                            className="rounded-circle header-profile-user"
                            src="assets/images/users/user.png"
                            alt="Header Avatar"
                        />
                        <span className="d-none d-xl-inline-block ms-1" key="t-henry">

                            {JSON.parse(localStorage.getItem("user_data")).first_name}
                        </span>
                        <i className="mdi mdi-chevron-down d-none d-xl-inline-block" />
                    </button>
                    <div className="dropdown-menu dropdown-menu-end">

                        {/* item*/}
                        {/* <a className="dropdown-item" href="index.html#"><i className="bx bx-user font-size-16 align-middle me-1" /> <span key="t-profile">Profile</span></a> */}
                        {/* <div className="dropdown-divider" /> */}
                        <a className="dropdown-item text-danger" onClick={Logout}>

                            <i className="bx bx-power-off font-size-16 align-middle me-1 text-danger" />
                            <span key="t-logout"> Logout </span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </header>


    )
}

export default Header