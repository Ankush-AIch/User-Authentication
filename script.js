const container = document.querySelector('.container');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');

loginLink.addEventListener("click", (e)=>{
    e.preventDefault();
    container.classList.add('active');
})

registerLink.addEventListener("click", (e)=>{
    e.preventDefault();
    container.classList.remove('active');
})