import { useEffect, useState } from "react";
import { api } from "../../services/api.js";
import RequirementRow from "../../components/Requirements/RequirementRow.jsx";
import BlurFade from "../../components/ui/BlurFade.jsx";
import StatusBanner from "../../components/ui/StatusBanner.jsx";

export default function RequirementsPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getDependencies()
      .then((data) => setItems(data.items))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="space-y-6">
      <BlurFade>
        <header className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Requisitos del sistema
          </h2>
          <p className="text-sm text-muted-foreground">
            Herramientas detectadas en el host (solo lectura).
          </p>
        </header>
      </BlurFade>

      {error && <StatusBanner tipo="error">{error}</StatusBanner>}

      <div className="space-y-3">
        {items.map((item, index) => (
          <BlurFade key={item.nombre} delay={index * 0.04}>
            <RequirementRow item={item} />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
