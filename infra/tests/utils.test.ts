import { beforeEach, describe, expect, it } from 'vitest';

import { getElement, getItemFromStorage, setItemToStorage } from '../utils.js';
import type { User } from '../model.js';

const user: User = {
	username: 'admin',
	email: 'admin@mail.ru',
	password: 'password123',
};

describe('storage utils', () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it('возвращает null, если ключа нет', () => {
		expect(getItemFromStorage<User>('user')).toBeNull();
	});

	it('сохраняет и читает объект пользователя', () => {
		setItemToStorage('user', user);

		expect(getItemFromStorage<User>('user')).toEqual(user);
	});
});

describe('getElement', () => {
	beforeEach(() => {
		document.body.innerHTML = '';
	});

	it('возвращает элемент по селектору', () => {
		document.body.innerHTML = '<input id="email" />';

		const input = getElement<HTMLInputElement>('#email');

		expect(input).toBeInstanceOf(HTMLInputElement);
		expect(input.id).toBe('email');
	});

	it('бросает ошибку, если элемент не найден', () => {
		expect(() => getElement('.missing')).toThrow('Элемент не найден');
	});
});
