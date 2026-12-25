import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AppSettingsProvider } from './contexts/AppSettingsContext.tsx';
import { AuthProvider } from './contexts/AuthContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <AppSettingsProvider>
    <AuthProvider>
      <App />
    </AuthProvider>
  </AppSettingsProvider>
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // ignora erro de registro em ambientes de prévia restritos
    });
  });
}
