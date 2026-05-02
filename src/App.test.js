import { render } from '@testing-library/react';
import App from './App';

// Mock Vercel Analytics before importing App
jest.mock('@vercel/analytics/react');

test('renders app without crashing', () => {
  render(<App />);
  // App should render without errors
  expect(true).toBe(true);
});
