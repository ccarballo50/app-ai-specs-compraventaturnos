import { useEffect, useState } from "react";
import { fetchCurrentUser, fetchShifts, fetchOffers } from "./api";
import type { User, Shift, Offer } from "./types";

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [month, setMonth] = useState<string>("2025-11");

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const [u, s, o] = await Promise.all([
          fetchCurrentUser(),
          fetchShifts(month),
          fetchOffers({ month })
        ]);

        setUser(u);
        setShifts(s);
        setOffers(o);
      } catch (err: any) {
        console.error(err);
        setError(err.message ?? "Error cargando datos");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [month]);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: "1.5rem" }}>
      <h1>Compraventa de turnos</h1>

      <section
        style={{
          marginBottom: "1.5rem",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: 8
        }}
      >
        <h2>Usuario actual</h2>
        {user ? (
          <div>
            <p>
              <strong>Nombre:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Rol:</strong> {user.role}
            </p>
          </div>
        ) : (
          <p>No hay usuario cargado.</p>
        )}
      </section>

      <section
        style={{
          marginBottom: "1.5rem",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: 8
        }}
      >
        <h2>Mes</h2>
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
      </section>

      {loading && <p>Cargando datos...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <section
        style={{
          marginBottom: "1.5rem",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: 8
        }}
      >
        <h2>Mis turnos</h2>
        {shifts.length === 0 ? (
          <p>No hay turnos para este mes.</p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "0.5rem"
            }}
          >
            <thead>
              <tr>
                <th style={{ borderBottom: "1px solid #ccc" }}>Fecha</th>
                <th style={{ borderBottom: "1px solid #ccc" }}>Tipo</th>
                <th style={{ borderBottom: "1px solid #ccc" }}>Servicio</th>
              </tr>
            </thead>
            <tbody>
              {shifts.map((shift) => (
                <tr key={shift.id}>
                  <td style={{ borderBottom: "1px solid #eee" }}>
                    {shift.date}
                  </td>
                  <td style={{ borderBottom: "1px solid #eee" }}>
                    {shift.type}
                  </td>
                  <td style={{ borderBottom: "1px solid #eee" }}>
                    {shift.service ?? "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section
        style={{
          marginBottom: "1.5rem",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: 8
        }}
      >
        <h2>Ofertas este mes</h2>
        {offers.length === 0 ? (
          <p>No hay ofertas para este mes.</p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "0.5rem"
            }}
          >
            <thead>
              <tr>
                <th style={{ borderBottom: "1px solid #ccc" }}>ID</th>
                <th style={{ borderBottom: "1px solid #ccc" }}>Modo</th>
                <th style={{ borderBottom: "1px solid #ccc" }}>Estado</th>
                <th style={{ borderBottom: "1px solid #ccc" }}>Notas</th>
              </tr>
            </thead>
            <tbody>
              {offers.map((offer) => (
                <tr key={offer.id}>
                  <td style={{ borderBottom: "1px solid #eee" }}>
                    {offer.id}
                  </td>
                  <td style={{ borderBottom: "1px solid #eee" }}>
                    {offer.mode}
                  </td>
                  <td style={{ borderBottom: "1px solid #eee" }}>
                    {offer.status}
                  </td>
                  <td style={{ borderBottom: "1px solid #eee" }}>
                    {offer.notes ?? "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default App;
