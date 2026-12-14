// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoMerkleKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoMerkleKit/i);
    expect(titleElement).toBeInTheDocument();
});
