import type { User } from './model';

export const getItemFromStorage = <T>(key: string) => {
	const value = localStorage.getItem(key);

	if (value === null) {
		return null;
	}

	return JSON.parse(value) as T;
};

export const setItemToStorage = <T>(key: string, value: T) => {
	localStorage.setItem(key, JSON.stringify(value));
};

export const getElement = <T extends Element>(selector: string) => {
	const element = document.querySelector<T>(selector);

	if (element === null) {
		throw new Error('Элемент не найден');
	}

	return element;
};

export const getGreetingName = () => {
	const user = getItemFromStorage<User>('user');
	const usernameFromUrl = new URLSearchParams(window.location.search).get(
		'username',
	);
	return `Приветствую тебя, ${usernameFromUrl ?? user?.username ?? 'неизвестный'}`;
};
