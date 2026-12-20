// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders socketstudio title', () => {
    render(<App />);
    const titleElement = screen.getByText(/socketstudio/i);
    expect(titleElement).toBeInTheDocument();
});
