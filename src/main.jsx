import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { ErrorBoundary } from './components/ErrorBoundary.jsx';

const QueryCliente = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <ErrorBoundary> */}
      <QueryClientProvider client={QueryCliente}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    {/* </ErrorBoundary> */}
  </StrictMode>
);
