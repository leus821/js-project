import type { User } from '../model/model';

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

export const getGreetingName = (username?: string) => {
	const user = getItemFromStorage<User>('user');
	const name = username ?? user?.username ?? 'неизвестный';
	return `Приветствую тебя, ${name}`;
};
