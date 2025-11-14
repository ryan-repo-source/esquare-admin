import $ from 'jquery'
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Scripts = () => {
    const navigate = useNavigate();
    const location = useLocation();
    useEffect(() => {
        $('#scripts').html("");
        $('#sidebar-menu a').unbind().click(function () {
            $('#sidebar-menu a').removeClass('active')
            $(this).addClass('active')
        })
        var addf = document.createElement('script');
        addf.src = "assets/libs/jquery/jquery.min.js";
        document.getElementById("scripts").appendChild(addf);

        var addf2 = document.createElement('script');
        addf2.src = "assets/libs/bootstrap/js/bootstrap.bundle.min.js";
        document.getElementById("scripts").appendChild(addf2);

        var addf3 = document.createElement('script');
        addf3.src = "assets/libs/metismenu/metisMenu.min.js";
        document.getElementById("scripts").appendChild(addf3);

        var addf4 = document.createElement('script');
        addf4.src = "assets/libs/simplebar/simplebar.min.js";
        document.getElementById("scripts").appendChild(addf4);

        var addf5 = document.createElement('script');
        addf5.src = "assets/libs/node-waves/waves.min.js";
        document.getElementById("scripts").appendChild(addf5);

        var addf6 = document.createElement('script');
        addf6.src = "assets/libs/apexcharts/apexcharts.min.js";
        document.getElementById("scripts").appendChild(addf6);

        var addf7 = document.createElement('script');
        addf7.src = "assets/js/pages/dashboard.init.js";
        document.getElementById("scripts").appendChild(addf7);

        var addf8 = document.createElement('script');
        addf8.src = "assets/js/app.js";
        document.getElementById("scripts").appendChild(addf8);

        setInterval(function () {
            if ($('.msg-box').hasClass('green')) {
                setTimeout(function () {
                    $('.msg-box').removeClass('green')
                }, 2000)
            }
            if (localStorage.getItem('user_data') != null) {
                setTimeout(function () {
                    localStorage.removeItem('user_data');
                    navigate('/admin/login');
                }, 3600000)
            }
        }, 2000)
    },[location.pathname])
}

export default Scripts