// src/App.tsx
import "@/global.css";
import ErrorBoundary from "./components/ErrorBoundary";
import { useAuth } from "./context/AuthContext";
import LoadingScreen from "./layout/components/LoadingScreen";
import { PrivateRouter, PublicRouter } from "./routes/section";

function App() {
  const { isAuthenticated } = useAuth();
  const auth = isAuthenticated();

  if (auth === null) {
    return <LoadingScreen />;
  }

  return (
    <ErrorBoundary>
      {auth ? <PrivateRouter /> : <PublicRouter />}
    </ErrorBoundary>
  );
}

export default App;