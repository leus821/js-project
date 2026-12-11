import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../components/Button/Button';

describe('Button', () => {
	it('renders text and handles click', async () => {
		const onClick = vi.fn();
		const user = userEvent.setup();

		render(
			<Button variant="primary" onClick={onClick}>
				Нажми
			</Button>,
		);

		const button = screen.getByRole('button', { name: 'Нажми' });
		await user.click(button);

		expect(button).toBeInTheDocument();
		expect(onClick).toHaveBeenCalledOnce();
	});

	it('applies secondary variant class', () => {
		render(<Button variant="secondary">Выйти</Button>);

		const button = screen.getByRole('button', { name: 'Выйти' });
		expect(button.className).toContain('secondary');
	});
});
