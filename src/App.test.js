import { render, screen } from '@testing-library/react';
import App from './App';

test('renders dashboard heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/داشبورد مدیریت معلم/i);
  expect(headingElement).toBeInTheDocument();
});
