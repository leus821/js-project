import { Button } from '../Button/Button';
import { getGreetingName } from '../../utils/utils';
import styles from './Greeting.module.css';

type GreetingProps = {
	username: string;
	onExit: () => void;
};

export function Greeting({ username, onExit }: GreetingProps) {
	return (
		<main className={styles.container}>
			<h2>{getGreetingName(username)}</h2>
			<Button variant="primary" type="button" onClick={onExit}>
				Выйти
			</Button>
		</main>
	);
}
