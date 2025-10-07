import { Routes, Route, Navigate, useSearchParams } from "react-router-dom";
import Home from "./components/pagine/Home";
import ServiziSanitari from "./components/pagine/ServiziSanitari";
import ServiziAmministrativi from "./components/pagine/ServiziAmministrativi";
import DocumentiPersonali from "./components/pagine/DocumentiPersonali";
import IlMioSpazio from "./components/pagine/IlMioSpazio";
import Dizionari from "./components/pagine/Dizionari";
import TrovaStruttura from "./components/sottopagine/TrovaStruttura/TrovaStruttura";
import ElencoComuni from "./components/sottopagine/ElencoComuni";
import Profilo from "./components/sottopagine/Profilo";
import Moduli from "./components/sottopagine/Moduli";
import DizionarioAntitruffa from "./components/sottopagine/DizionarioAntitruffa";
import SpiegaParola from "./components/sottopagine/SpiegaParola";
import GuidaPrenotazioni from "./components/sottopagine/guide/GuidaPrenotazioni";
import GuidaDispositivi from "./components/sottopagine/guide/GuidaDispositivi";
import GuidaSpid from "./components/sottopagine/guide/GuidaSpid";
import GuidaTesseraSanitaria from "./components/sottopagine/guide/GuidaTesseraSanitaria";
import GuidaRinnovoPatente from "./components/sottopagine/guide/GuidaRinnovoPatente";
import GuidaCartaIdentita from "./components/sottopagine/guide/GuidaCartaIdentita";
import { useAuth } from "./AuthContext";
import Bozze from "./components/sottopagine/Bozze";
import Promemoria from "./components/sottopagine/Promemoria";
import PageNotFound from "./components/pagine/PageNotFound";
import Layout from "./components/layout/Layout";
import LoginForm from "./components/login/LoginForm";

// Componente per gestire il redirect dopo login
function LoginPage() {
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';

  return <LoginForm redirectTo={redirectTo} />;
}

// Componente per le rotte protette
function ProtectedRoute({ children, redirectTo = '/' }: { children: React.ReactNode; redirectTo?: string }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(redirectTo)}`} replace />;
  }

  return <>{children}</>;
}

function AppRouter() {
  const { isAuthenticated, getUserProfile } = useAuth();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/ServiziSanitari" element={<ServiziSanitari />} />
        <Route path="/ServiziAmministrativi" element={<ServiziAmministrativi />} />
        <Route path="/DocumentiPersonali" element={<DocumentiPersonali />} />
        <Route path="/Dizionari" element={<Dizionari />} />
        <Route path="/TrovaStrutture" element={<TrovaStruttura />} />
        <Route path="/trova-struttura" element={<TrovaStruttura />} />
        <Route path="/ElencoComuni" element={<ElencoComuni />} />

        {/* Rotte protette */}
        <Route
          path="/IlMioSpazio"
          element={
            <ProtectedRoute redirectTo="/IlMioSpazio">
              <IlMioSpazio />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Profilo"
          element={
            <ProtectedRoute redirectTo="/Profilo">
              <Profilo />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Bozze"
          element={
            <ProtectedRoute redirectTo="/Bozze">
              <Bozze />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Promemoria"
          element={
            <ProtectedRoute redirectTo="/Promemoria">
              <Promemoria />
            </ProtectedRoute>
          }
        />

        {/* Rotte pubbliche */}
        <Route path="/Moduli" element={<Moduli isAuthenticated={isAuthenticated} getUserProfile={getUserProfile} />} />
        <Route path="/DizionarioAntitruffa" element={<DizionarioAntitruffa />} />
        <Route path="/SpiegaParola" element={<SpiegaParola />} />
        <Route path="/guida/prenotazioni" element={<GuidaPrenotazioni />} />
        <Route path="/guida/dispositivi" element={<GuidaDispositivi />} />
        <Route path="/guida/spid" element={<GuidaSpid />} />
        <Route path="/guida/tessera-sanitaria" element={<GuidaTesseraSanitaria />} />
        <Route path="/guida/rinnovo-patente" element={<GuidaRinnovoPatente />} />
        <Route path="/guida/carta-identita" element={<GuidaCartaIdentita />} />
      </Route>

      {/* Rotte fuori dal layout */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default AppRouter;