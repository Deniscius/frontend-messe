import TypeDemandePage from "../pages/dashboard/typeDemande/TypeDemandePage";
import ForfaitTarifPage from "../pages/dashboard/forfaitTarif/ForfaitTarifPage";
import HorairePage from "../pages/dashboard/horaire/HorairePage";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/localites" element={<LocalitePage />} />
        <Route path="/dashboard/paroisses" element={<ParoissePage />} />
        <Route path="/dashboard/type-demandes" element={<TypeDemandePage />} />
        <Route path="/dashboard/forfaits" element={<ForfaitTarifPage />} />
        <Route path="/dashboard/horaires" element={<HorairePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}