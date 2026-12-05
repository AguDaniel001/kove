import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {AppProviders} from './app/providers/AppProviders.tsx';
import {enableMocking} from './mocks/enableMocking.ts';
import './index.css';

async function bootstrap() {
  try {
    await enableMocking();
  } catch (error) {
    console.error("[mocks] Failed to start MSW; continuing without mocks.", error);
  }

  createRoot(document.getElementById('root')!).render(
    <AppProviders>
      <App />
    </AppProviders>,
  );
}

void bootstrap();
