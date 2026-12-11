import { useState } from 'react';
import { Button } from '../Button/Button';
import { GoogleIcon, VkIcon } from '../Icons/Icons';
import type { User } from '../../model/model';
import { setItemToStorage } from '../../utils/utils';
import styles from './AuthForm.module.css';

const VALID_CREDENTIALS = {
	username: 'admin',
	email: 'admin@mail.ru',
	password: 'password123',
};

type AuthFormProps = {
	onSuccess: (user: User) => void;
};

export function AuthForm({ onSuccess }: AuthFormProps) {
	const [username, setUsername] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [saveSession, setSaveSession] = useState(false);

	const [userError, setUserError] = useState('');
	const [emailError, setEmailError] = useState('');
	const [passwordError, setPasswordError] = useState('');
	const [generalError, setGeneralError] = useState('');

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		setEmailError('');
		setUserError('');
		setPasswordError('');
		setGeneralError('');

		let isValid = true;

		if (username.length < 4) {
			setUserError('Имя пользователя должно состоять хотя бы из 4 символов');
			isValid = false;
		}

		if (password.length < 8) {
			setPasswordError('Пароль не может быть меньше 8 символов');
			isValid = false;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!emailRegex.test(email)) {
			setEmailError('Введите корректный email');
			isValid = false;
		}

		if (isValid) {
			const isCredentialsValid =
				username === VALID_CREDENTIALS.username &&
				email === VALID_CREDENTIALS.email &&
				password === VALID_CREDENTIALS.password;

			if (!isCredentialsValid) {
				setGeneralError(
					'Неверный логин, email или пароль. Попробуйте ещё раз.',
				);
				isValid = false;
			}
		}

		if (isValid) {
			const payload: User = {
				username,
				email,
				password,
			};

			if (saveSession) {
				setItemToStorage<User>('user', payload);
			}

			onSuccess(payload);
		}
	};

	return (
		<main>
			<section>
				<div className={styles.container}>
					<h2 id="auth-title">Вход</h2>
					<form
						id="auth-form"
						className={`${styles.form} ${styles.authForm}`}
						aria-labelledby="auth-title"
						noValidate
						onSubmit={handleSubmit}
					>
						<span className={styles.hello}>Рады вас видеть!</span>
						<div className={styles.socials}>
							<a
								aria-label="Войти через гугл"
								className={styles.socialLink}
								href="https://google.com"
							>
								<GoogleIcon className={styles.icon} />
							</a>
							<a
								aria-label="Войти через вк"
								className={styles.socialLink}
								href="https://vk.com"
							>
								<VkIcon className={styles.icon} />
							</a>
						</div>
						<div className={styles.inputs}>
							<div className={styles.field}>
								<label className="visually-hidden" htmlFor="user">
									Имя пользователя
								</label>
								<input
									autoComplete="username"
									id="user"
									name="username"
									className={styles.input}
									type="text"
									placeholder="Введите имя"
									aria-describedby="user-error"
									required
									value={username}
									onChange={(e) => setUsername(e.target.value)}
								/>
								<span id="user-error" className={styles.error} role="alert">
									{userError}
								</span>
							</div>
							<div className={styles.field}>
								<label className="visually-hidden" htmlFor="email">
									Email
								</label>
								<input
									autoComplete="email"
									id="email"
									name="email"
									className={styles.input}
									type="email"
									placeholder="Введите email"
									aria-describedby="email-error"
									required
									value={email}
									onChange={(e) => setEmail(e.target.value)}
								/>
								<span id="email-error" className={styles.error} role="alert">
									{emailError}
								</span>
							</div>
							<div className={styles.field}>
								<label className="visually-hidden" htmlFor="password">
									Пароль
								</label>
								<input
									autoComplete="current-password"
									id="password"
									name="password"
									className={styles.input}
									type="password"
									placeholder="Введите пароль"
									aria-describedby="password-error"
									required
									value={password}
									onChange={(e) => setPassword(e.target.value)}
								/>
								<span id="password-error" className={styles.error}>
									{passwordError}
								</span>
							</div>

							<label className={styles.saveSession} htmlFor="session">
								<input
									id="session"
									name="remember"
									type="checkbox"
									checked={saveSession}
									onChange={(e) => setSaveSession(e.target.checked)}
								/>
								Сохранить сессию
							</label>
						</div>
						<span className={styles.error} role="alert">
							{generalError}
						</span>
						<Button variant="primary" type="submit">
							Войти
						</Button>
					</form>
				</div>
			</section>
		</main>
	);
}
