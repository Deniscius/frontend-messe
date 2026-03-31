export default function HomePage() {
  return (
    <div className="py-5 text-center">
      <h1 className="fw-bold mb-3">Plateforme de demande de messe</h1>
      <p className="text-muted mb-4">
        Bienvenue sur l’interface publique. Ici on ajoutera ensuite la création
        de demande, le suivi et les informations des paroisses.
      </p>

      <a href="/dashboard" className="btn btn-success">
        Aller au dashboard
      </a>
    </div>
  );
}