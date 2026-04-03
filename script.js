// 1. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
});

// 2. Pop-up Logic
const modal = document.getElementById('quoteModal');
const serviceLabel = document.getElementById('serviceLabel');
const hiddenInput = document.getElementById('hiddenServiceInput');
const closeBtn = document.querySelector('.close-btn');

document.querySelectorAll('.service-box').forEach(box => {
    box.addEventListener('click', () => {
        const service = box.getAttribute('data-service');
        serviceLabel.innerText = service;
        hiddenInput.value = service;
        modal.style.display = 'flex';
    });
});

closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };

// 3. Auto Date
document.getElementById('year').textContent = new Date().getFullYear();
