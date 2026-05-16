import { render, screen } from '@testing-library/react';
import App from './App';

// Placeholder test from CRA template. Update when adding real assertions.
test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
