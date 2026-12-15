import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register global Google Maps Platform quota/auth failure listeners before Maps script loads
if (typeof window !== 'undefined') {
  const gmpWindow = window as Window & { gm_authFailure?: () => void };
  const dispatchQuotaExceeded = () => {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  };

  gmpWindow.gm_authFailure = () => {
    dispatchQuotaExceeded();
  };

  const originalConsoleError = console.error.bind(console);
  console.error = (...args: unknown[]) => {
    const joined = args.map((item) => String(item ?? '')).join(' ');
    if (joined.includes('OverQuotaMapError') || joined.includes('QuotaExceededError')) {
      dispatchQuotaExceeded();
    }
    originalConsoleError(...args);
  };
}

createRoot(document.getElementById('root')!).render(<App />);

