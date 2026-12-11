import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('App', () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it('Показывает ошибки валидации для нееверных данных', async () => {
		const user = userEvent.setup();
		render(<App />);

		await user.click(screen.getByRole('button', { name: 'Войти' }));

		expect(
			screen.getByText(
				'Имя пользователя должно состоять хотя бы из 4 символов',
			),
		).toBeInTheDocument();
		expect(
			screen.getByText('Пароль не может быть меньше 8 символов'),
		).toBeInTheDocument();
		expect(screen.getByText('Введите корректный email')).toBeInTheDocument();
	});

	it('shows error for wrong credentials', async () => {
		const user = userEvent.setup();
		render(<App />);

		await user.type(screen.getByLabelText('Имя пользователя'), 'user');
		await user.type(screen.getByLabelText('Email'), 'user@mail.ru');
		await user.type(screen.getByLabelText('Пароль'), 'password123');
		await user.click(screen.getByRole('button', { name: 'Войти' }));

		expect(
			screen.getByText('Неверный логин, email или пароль. Попробуйте ещё раз.'),
		).toBeInTheDocument();
	});

	it('Логинит с правильным паролем и приветствует юзера', async () => {
		const user = userEvent.setup();
		render(<App />);

		await user.type(screen.getByLabelText('Имя пользователя'), 'admin');
		await user.type(screen.getByLabelText('Email'), 'admin@mail.ru');
		await user.type(screen.getByLabelText('Пароль'), 'password123');
		await user.click(screen.getByRole('button', { name: 'Войти' }));

		expect(
			screen.getByRole('heading', { name: 'Приветствую тебя, admin' }),
		).toBeInTheDocument();
	});

	it('Выходит на регу', async () => {
		const user = userEvent.setup();
		render(<App />);

		await user.type(screen.getByLabelText('Имя пользователя'), 'admin');
		await user.type(screen.getByLabelText('Email'), 'admin@mail.ru');
		await user.type(screen.getByLabelText('Пароль'), 'password123');
		await user.click(screen.getByRole('button', { name: 'Войти' }));
		await user.click(screen.getByRole('button', { name: 'Выйти' }));

		expect(screen.getByRole('heading', { name: 'Вход' })).toBeInTheDocument();
	});

	it('Берет сохраненного пользователя из localstorage', () => {
		localStorage.setItem(
			'user',
			JSON.stringify({
				username: 'admin',
				email: 'admin@mail.ru',
				password: 'password123',
			}),
		);

		render(<App />);

		expect(
			screen.getByRole('heading', { name: 'Приветствую тебя, admin' }),
		).toBeInTheDocument();
	});
});
