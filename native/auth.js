import { getItemFromStorage, setItemToStorage } from './utils.js';

const formElement = document.querySelector('.form');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const userInput = document.querySelector('#user');
const saveCheckbox = document.querySelector('#session');

const userErrorBlock = document.querySelector('.error-username');
const emailErrorBlock = document.querySelector('.error-email');
const passwordErrorBlock = document.querySelector('.error-password');
const generalErrorBlock = document.querySelector('.error-general');

const VALID_CREDENTIALS = {
	username: 'admin',
	email: 'admin@mail.ru',
	password: 'password123',
};

const user = getItemFromStorage('user');

if (user) {
	window.location.href = 'welcome.html';
}

formElement.addEventListener('submit', e => {
	e.preventDefault();

	const username = userInput.value;
	const email = emailInput.value;
	const password = passwordInput.value;
	const isSessionSaved = saveCheckbox.checked;

	emailErrorBlock.innerText = '';
	userErrorBlock.innerText = '';
	passwordErrorBlock.innerText = '';
	generalErrorBlock.innerText = '';

	let isValid = true;

	if (username.length < 4) {
		userErrorBlock.innerText =
			'Имя пользователя должно состоять хотя бы из 4 символов';
		isValid = false;
	}

	if (password.length < 8) {
		passwordErrorBlock.innerText = 'Пароль не может быть меньше 8 символов';
		isValid = false;
	}

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (!emailRegex.test(email)) {
		emailErrorBlock.innerText = 'Введите корректный email';
		isValid = false;
	}

	if (isValid) {
		const isCredentialsValid =
			username === VALID_CREDENTIALS.username &&
			email === VALID_CREDENTIALS.email &&
			password === VALID_CREDENTIALS.password;

		if (!isCredentialsValid) {
			generalErrorBlock.innerText =
				'Неверный логин, email или пароль. Попробуйте ещё раз.';
			isValid = false;
		}
	}

	if (isValid) {
		const payload = {
			username,
			email,
			password,
		};

		if (isSessionSaved) {
			setItemToStorage('user', payload);
		}

		window.location.href = `welcome.html?username=${username}`;
	}
});
