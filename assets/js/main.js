// مثال: رسالة تبديل اللغة
document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.onclick = () => alert("دعم اللغة الإنجليزية قادم قريبًا!");
    }
});

// مثال: معالجة نموذج التواصل
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.onsubmit = function(e) {
        e.preventDefault();
        const alertBox = document.getElementById('formAlert');
        alertBox.classList.remove('d-none');
        setTimeout(() => alertBox.classList.add('d-none'), 5000);
        this.reset();
    };
}
