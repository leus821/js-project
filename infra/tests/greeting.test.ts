import { beforeEach, describe, expect, it } from 'vitest';

import { getGreetingName, setItemToStorage } from '../utils.js';
import type { User } from '../model.js';

const user: User = {
	username: 'admin',
	email: 'admin@mail.ru',
	password: 'password123',
};

describe('getGreetingName', () => {
	beforeEach(() => {
		localStorage.clear();
		window.history.replaceState({}, '', '/welcome.html');
	});

	it('берёт имя из URL-параметра', () => {
		window.history.replaceState({}, '', '/welcome.html?username=from-url');

		expect(getGreetingName()).toBe('Приветствую тебя, from-url');
	});

	it('берёт имя из сохранённого пользователя', () => {
		setItemToStorage('user', user);

		expect(getGreetingName()).toBe('Приветствую тебя, admin');
	});

	it('отдаёт приоритет имени из URL', () => {
		setItemToStorage('user', user);
		window.history.replaceState({}, '', '/welcome.html?username=from-url');

		expect(getGreetingName()).toBe('Приветствую тебя, from-url');
	});

	it('возвращает заглушку, если данных нет', () => {
		expect(getGreetingName()).toBe('Приветствую тебя, неизвестный');
	});
});
