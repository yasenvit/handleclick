import { render, screen } from '@testing-library/react';
import App from './App';
import { MemoryRouter } from 'react-router-dom';

test('renders the footer attribution with the LinkedIn profile link', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText(/Created by/)).toBeInTheDocument();
  const authorLink = screen.getByRole('link', { name: 'Vitaliy Yasenivskyy' });
  expect(authorLink).toHaveAttribute('href', 'https://www.linkedin.com/in/yasenvit/');
  expect(screen.getByText(/© 2020 New York/)).toBeInTheDocument();
});

test('shows the Ishikawa navigation tab and route', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  const link = screen.getByRole('link', { name: 'Ishikawa diagram' });
  expect(link).toHaveAttribute('href', '/ishikawa-diagram');
});
