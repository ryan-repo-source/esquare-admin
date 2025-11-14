import React, { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import $ from 'jquery';

const Sidebar = () => {
    const [geturl, setGeturl] = useState("");
    const [cms, setCms] = useState([]);

    useEffect(() => {
        getUrl();
        getCms();
    }, [])
    useEffect(() => {
        $('#vertical-menu-btn').unbind().click(function () {
            $('.vertical-menu').toggle();
        })
    })
    const pathname = useLocation().pathname;
    useEffect(() => {
        if ($(window).width() < 768) {
            $('.vertical-menu').hide();
        }
    }, [pathname])
    if (pathname == '/') return false;
    const getUrl = async () => {
        await axios.get('https://beta.e-square.co.uk:3003/get-site-url', { headers: { 'Auth': localStorage.getItem('accessToken') } }).then(function (res) {
            setGeturl(res.data[0].value);
        })
    }
    const getCms = async () => {
        await axios.get('https://beta.e-square.co.uk:3003/get-cms', { headers: { 'Auth': localStorage.getItem('accessToken') } }).then(function (res) {
            setCms(res.data);
        })
    }

    const uniqueElements = [...new Set(cms)];

    const count = uniqueElements.map(element => [
        element,
        cms.filter(el => el.page_name === element.page_name).length,
    ]);

    var result = count.reduce((unique, o) => {
        if (!unique.some(obj => obj[0].page_name === o[0].page_name)) {
            unique.push(o);
        }
        return unique;
    }, []);


    // [ [ 'one', 3 ], [ 'two', 2 ], [ 'three', 1 ] ]
    // console.log(count);
    return (
        <div className="vertical-menu">
            <div data-simplebar className="h-100">
                {/*- Sidemenu */}
                <div id="sidebar-menu">
                    {/* Left Menu Start */}
                    <ul className="metismenu list-unstyled" id="side-menu">
                        <li className="menu-title" key="t-menu">Menu</li>
                        <li><Link to="/admin" key="t-default"><i className="bx bx-home-circle" />
                            <span key="t-dashboards">Dashboards</span></Link></li>
                        <li><Link to="/admin/rate-list" key="t-default"><i className="fa fa-image" />
                            <span key="t-dashboards">Rate List</span></Link></li>
                        <li><Link to="/admin/banner" key="t-default"><i className="fa fa-image" />
                            <span key="t-dashboards">Banner</span></Link></li>
                        <li><Link to="/admin/contact-inq" key="t-default"><i className="bx bxs-contact" />
                            <span key="t-dashboards">Contact Inquiries</span></Link></li>
                        <li><Link to="/admin/faqs" key="t-default"><i className="bx bx-question-mark" />
                            <span key="t-dashboards">Faqs Management</span></Link></li>
                        <li><Link to="/admin/reviews" key="t-default"><i className="bx bxs-user" />
                            <span key="t-dashboards">Reviews Management</span></Link></li>
                        <li><Link to="/admin/testimonials" key="t-default"><i className="bx bx-message-square-dots" />
                            <span key="t-dashboards">Testimonials Management</span></Link></li>
                        <li><Link to="/admin/order-listing" key="t-default"><i className='bx bx-wallet-alt'></i>
                            <span key="t-dashboards">Orders Management</span></Link></li>
                        <li><Link to="/admin/products-listing" key="t-default"><i className='bx bx-store'></i>
                            <span key="t-dashboards">Products Management</span></Link></li>
                        <li><Link to="/admin/deals" key="t-default"><i className="fab fa-ideal"></i>
                            <span key="t-dashboards">Deals</span></Link></li>
                        <li><Link to="/admin/email-templates" key="t-default"><i className="bx bxs-envelope" />
                            <span key="t-dashboards">Email Templates</span></Link></li>
                        <li>
                            <a className="has-arrow waves-effect">
                                <i className="bx bx-grid-alt" />
                                <span key="t-dashboards">Category Management</span>
                            </a>
                            <ul className="sub-menu" aria-expanded="false">
                                <li><Link to="/admin/categories" key="t-default">Parent Category</Link></li>
                                <li><Link to="/admin/sub-categories" key="t-saas">Child Category</Link></li>
                            </ul>
                        </li>
                        {/* <li className="menu-title" key="t-apps">Site</li> */}
                        <li><a target="_blank" href={geturl} key="t-default"><i className="bx bx-globe" />
                            <span key="t-dashboards">Visit Website</span></a></li>
                        <li>
                            <a className="has-arrow waves-effect">
                                <i className="bx bx-sitemap" />
                                <span key="t-dashboards">Site Management</span>
                            </a>
                            <ul className="sub-menu" aria-expanded="false">
                                <li><Link to="/admin/logo-management" key="t-default">Logo Management</Link></li>
                                <li><Link to="/admin/favicon-management" key="t-saas">Favicon Management</Link></li>
                                <li><Link to="/admin/colors-management" key="t-saas">Colors Management</Link></li>
                                <li><Link to="/admin/site-info" key="t-saas">Site Info</Link></li>
                            </ul>
                        </li>
                        {/* <li className="menu-title" key="t-apps">CMS</li> */}
                        <li>
                            <a className="has-arrow waves-effect">
                                <i className="bx bxs-book-content" />
                                <span key="t-dashboards">Content Management</span>
                            </a>
                            <ul className="sub-menu" aria-expanded="false">
                                {
                                    result.map((item, key) => {
                                        return <li key={key}><Link to={`/admin/cms/${item[0].page_slug}`} key="t-default">{item[0].page_name}<span className="badge rounded-pill bg-primary float-end">{item[1]}</span></Link></li>
                                    })
                                }
                            </ul>
                        </li>
                        {/* <li className="menu-title" key="t-apps">Users</li> */}
                        <li>
                            <a className="has-arrow waves-effect">
                                <i className="bx bxs-user-detail" />
                                <span key="t-dashboards">User Management</span>
                            </a>
                            <ul className="sub-menu" aria-expanded="false">
                                <li><Link to="/admin/users/0" key="t-default">Buyers</Link></li>
                                <li><Link to="/admin/users/2" key="t-default">Suppliers</Link></li>
                                {/* <li><Link to="/admin/addUser" key="t-saas">Add User</Link></li> */}
                            </ul>
                        </li>
                        <li><Link to="/admin/newsletters" key="t-default"><i className="bx bxs-envelope" />
                            <span key="t-newsletters">Newsletters</span></Link></li>
                        <li><Link to="/admin/coupon" key="t-default"><i className="bx bxs-discount" />
                            <span key="t-dashboards">Coupon</span></Link></li>
                        <li><Link to="/admin/edituser/127" key="t-default"><i className="bx bxs-user" />
                            <span key="t-dashboards">Edit Profile</span></Link></li>
                    </ul>
                </div>
                {/* Sidebar */}
            </div>
        </div>

    )
}

export default Sidebar