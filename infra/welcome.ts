import { getElement, getGreetingName } from './utils.js';

getElement<HTMLTitleElement>('h2').innerText = getGreetingName();

getElement('.exit').addEventListener('click', () => {
	localStorage.removeItem('user');
	window.location.href = 'auth.html';
});
