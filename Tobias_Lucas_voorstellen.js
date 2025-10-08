const buttons = document.querySelectorAll('.tab-button');
const sections = document.querySelectorAll('section');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(button.dataset.target).classList.add('active');
    });
});
