import "./App.css";
import "./index.css";
import 'bulma/css/bulma.min.css';
import AppRouter from "./AppRouter";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./AuthContext";


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
            <AppRouter />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;