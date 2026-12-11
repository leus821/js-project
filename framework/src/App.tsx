import { useState } from 'react';
import styles from './App.module.css';
import { AuthForm } from './components/AuthForm/AuthForm';
import { Greeting } from './components/Greeting/Greeting';
import type { User } from './model/model';
import { getItemFromStorage } from './utils/utils';

function App() {
	const initialUser = getItemFromStorage<User>('user');

	const [currentUser, setCurrentUser] = useState(initialUser);

	const handleExit = () => {
		localStorage.removeItem('user');
		setCurrentUser(null);
	};

	return (
		<>
			<header className={styles.header}>
				<h1>Мой сайт</h1>
			</header>
			{currentUser ? (
				<Greeting username={currentUser.username} onExit={handleExit} />
			) : (
				<AuthForm onSuccess={setCurrentUser} />
			)}
			<footer className={styles.footer}>2026, все права защищены и тд</footer>
		</>
	);
}

export default App;
