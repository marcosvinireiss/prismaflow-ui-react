import { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import '@fontsource/poppins/600.css';   // títulos
import '@fontsource/inter/400.css';     // body
import '@fontsource/inter/500.css';


import App from './App.tsx';
import { AuthProvider } from './context/AuthContext.tsx';
import { NotificationProvider } from './context/NotificationContext.tsx';
import Toast from './components/Toast.tsx';
import ThemeModeProvider from './context/theme/ThemeModeProvider.tsx';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,  // não refaz requisição ao focar a aba
      refetchOnReconnect: false,    // não refaz ao reconectar a internet
      retry: 1,                     // número de tentativas de retry
      staleTime: 1000 * 60 * 5      // 5 minutos antes de considerar "stale"
    }
  }
});


createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <ThemeModeProvider>
            <NotificationProvider>
              <Suspense>
                <App />
                <Toast />
              </Suspense>
            </NotificationProvider>
          </ThemeModeProvider>
        </AuthProvider>
      </BrowserRouter>
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  // </StrictMode>
);