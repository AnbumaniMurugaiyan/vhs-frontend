import { persistor, store } from '@/store';
import 'ag-grid-community/styles/ag-grid.css'; // Corrected path, removed extra slash
import 'ag-grid-community/styles/ag-theme-alpine.css';
import ErrorBoundary from 'components/error-boundary/ErrorBoundary';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import { Slide, ToastContainer } from 'react-toastify';
import { PersistGate } from 'redux-persist/integration/react';
import TokenProvider from './hocs/useTokenProvider';
import { baseRoutes } from './routes/route';
import { Buffer } from 'buffer';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

window.Buffer = Buffer; // Make it globally available if needed elsewhere

// Create a QueryClient instance with custom configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
      retry: 1, // Retry once on failure (adjust based on your needs)
    },
  },
});

const Main = () => useRoutes(baseRoutes);

const App = () => {
  useEffect(() => {
    const currentVersion = localStorage.getItem('currentVersion');
    if (!currentVersion) {
      localStorage.setItem('currentVersion', '1.0.0');
    }
  }, []);

  return (
    <ErrorBoundary
      onReset={() => {
        window.location.reload();
      }}
    >
      <BrowserRouter>
        <Provider store={store}>
          <PersistGate persistor={persistor}>
            <QueryClientProvider client={queryClient}>
              <TokenProvider>
                <Main />
                <ToastContainer position="top-right" transition={Slide} />
              </TokenProvider>
            </QueryClientProvider>
          </PersistGate>
        </Provider>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
