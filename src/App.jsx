import { useState, useEffect } from 'react';
import './App.css';

const INITIAL_EQUIPMENTS = [
  { id: 1, name: "API-01", type: "Serveur", online: true, temperature: 42, usage: 65 },
  { id: 2, name: "DB-01", type: "Base de données", online: false, temperature: 0, usage: 0 },
  { id: 3, name: "GPU-01", type: "Calcul", online: true, temperature: 78, usage: 92 },
  { id: 4, name: "API-02", type: "Serveur", online: true, temperature: 54, usage: 37 },
  { id: 5, name: "CACHE-01", type: "Cache", online: true, temperature: 38, usage: 24 },
  { id: 6, name: "WORKER-01", type: "Traitement", online: false, temperature: 0, usage: 0 },
  { id: 7, name: "GPU-02", type: "Calcul", online: true, temperature: 65, usage: 88 },
  { id: 8, name: "DB-02", type: "Base de données", online: true, temperature: 45, usage: 56 },
];

const FILTERS = [
  { id: "all", label: "Tous" },
  { id: "online", label: "En ligne" },
  { id: "offline", label: "Hors ligne" },
];

function getUsageLevel(usage) {
  if (usage >= 85) return "high";
  if (usage >= 50) return "medium";
  return "low";
}

export default function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const filteredEquipments = INITIAL_EQUIPMENTS.filter((equipement) => {
    const matchSearch = equipement.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      filter === "all" ||
      (filter === "online" && equipement.online) ||
      (filter === "offline" && !equipement.online);
    return matchSearch && matchStatus;
  });

  return (
    <div className="page">
      <input
        className={loading ? "search is-loading" : "search"}
        type="search"
        placeholder={loading ? "Chargement..." : "🔍 Rechercher un équipement..."}
        value={search}
        disabled={loading}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            className={filter === f.id ? "filter active" : "filter"}
            disabled={loading}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="count">
        {loading ? "\u00A0" : `${filteredEquipments.length} équipement(s)`}
      </p>

      <div className="equipments">
        {loading
          ? INITIAL_EQUIPMENTS.map((equipement) => (
              <div className="equipment-card skeleton-card" key={equipement.id}>
                <div className="skeleton-header"></div>
                <div className="skeleton-body">
                  <div className="skeleton-line"></div>
                  <div className="skeleton-line"></div>
                  <div className="skeleton-line short"></div>
                </div>
              </div>
            ))
          : filteredEquipments.map((equipement) => (
              <div className="equipment-card" key={equipement.id}>

                <div className="equipment-name">
                  <span>{equipement.name}</span>
                  <span className={equipement.online ? "badge online" : "badge offline"}>
                    {equipement.online ? "En ligne" : "Hors ligne"}
                  </span>
                </div>

                <div className="equipment-details">
                  <p><span className="label">Type</span> {equipement.type}</p>
                  <p>
                    <span className="label">Température</span>
                    {equipement.online ? `${equipement.temperature}°C` : "—"}
                  </p>

                  <div className="usage-row">
                    <span className="label">Usage</span>
                    <div className="usage-bar">
                      <div
                        className={`usage-fill ${getUsageLevel(equipement.usage)}`}
                        style={{ width: `${equipement.usage}%` }}
                      ></div>
                    </div>
                    <span className="usage-value">{equipement.usage}%</span>
                  </div>
                </div>

              </div>
            ))}
      </div>

      {!loading && filteredEquipments.length === 0 && (
        <p className="empty">Aucun équipement trouvé.</p>
      )}
    </div>
  );
}