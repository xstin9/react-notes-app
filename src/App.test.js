import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders the notes app and allows adding a note', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /react notes app/i })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/note title/i), {
    target: { value: 'Grocery list' },
  });

  fireEvent.change(screen.getByLabelText(/note content/i), {
    target: { value: 'Milk, eggs, and bread.' },
  });

  fireEvent.click(screen.getByRole('button', { name: /add note/i }));

  expect(screen.getByText(/grocery list/i)).toBeInTheDocument();
  expect(screen.getByText(/milk, eggs, and bread\./i)).toBeInTheDocument();
});

























