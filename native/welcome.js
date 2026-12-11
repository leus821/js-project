import { getItemFromStorage } from './utils.js';

const user = getItemFromStorage('user');
const usernameFromUrl = new URLSearchParams(window.location.search).get(
	'username',
);

document.querySelector('h2').innerText = `Приветствую тебя, ${
	usernameFromUrl ?? user?.username ?? 'неизвестный'
}`;

document.querySelector('.exit').addEventListener('click', () => {
	localStorage.removeItem('user');
	window.location.href = 'auth.html';
});
