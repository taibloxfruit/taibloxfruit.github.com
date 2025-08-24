// script.js

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', navMenu.classList.contains('active'));
        });
    }

    // Đánh dấu liên kết hiện tại trong menu điều hướng
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPath || (currentPath === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else if (currentPath === 'chinh-sach-bao-mat.html' && linkHref.includes('chinh-sach-bao-mat')) {
             link.classList.add('active'); // Đánh dấu link "Pháp lý" nếu đang ở trang Chính sách
        } else if (currentPath === 'dieu-khoan-dich-vu.html' && linkHref.includes('dieu-khoan-dich-vu')) {
             link.classList.add('active'); // Đánh dấu link "Pháp lý" nếu đang ở trang Điều khoản
        }
    });
});