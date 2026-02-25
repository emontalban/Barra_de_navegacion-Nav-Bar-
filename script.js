    const bars = document.querySelector('#bars');
    bars.addEventListener('click', (e) => {
        e.preventDefault();
        bars.parentElement.classList.toggle('active');
    })