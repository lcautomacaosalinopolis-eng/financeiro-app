import { useState, useEffect } from "react";

export default function App() {
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState("entrada");
  const [motivo, setMotivo] = useState("");
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("registros");
    if (data) setRegistros(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("registros", JSON.stringify(registros));
  }, [registros]);

  const adicionar = () => {
    const v = parseFloat(valor);

    if (!v || v <= 0) {
      alert("Digite um valor válido");
      return;
    }

    const novo = {
      valor: v,
      tipo,
      motivo: motivo || "Sem descrição",
      data: new Date().toISOString()
    };

    setRegistros([novo, ...registros]);
    setValor("");
    setMotivo("");
  };

  const saldo = registros.reduce((acc, r) => {
    return r.tipo === "entrada" ? acc + r.valor : acc - r.valor;
  }, 0);

  const entradas = registros
    .filter(r => r.tipo === "entrada")
    .reduce((acc, r) => acc + r.valor, 0);

  const saidas = registros
    .filter(r => r.tipo === "saida")
    .reduce((acc, r) => acc + r.valor, 0);

  const resetar = () => {
    if (confirm("Apagar tudo?")) {
      setRegistros([]);
      localStorage.clear();
    }
  };

  return (
    <div style={{
      background: "#000",
      color: "#fff",
      minHeight: "100vh",
      padding: 20,
      fontFamily: "Arial"
    }}>
      <h2>💰 Financeiro</h2>

      <div style={{
        background: "#111",
        padding: 20,
        borderRadius: 12,
        marginBottom: 20
      }}>
        <p style={{ color: "#aaa" }}>Saldo disponível</p>
        <h1>R$ {saldo.toFixed(2)}</h1>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <div style={{ flex: 1, background: "#111", padding: 10, borderRadius: 10 }}>
          <p style={{ fontSize: 12, color: "#aaa" }}>Entradas</p>
          <strong style={{ color: "#00ff88" }}>R$ {entradas.toFixed(2)}</strong>
        </div>

        <div style={{ flex: 1, background: "#111", padding: 10, borderRadius: 10 }}>
          <p style={{ fontSize: 12, color: "#aaa" }}>Saídas</p>
          <strong style={{ color: "#ff4d4d" }}>R$ {saidas.toFixed(2)}</strong>
        </div>
      </div>

      <div style={{
        background: "#111",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20
      }}>
        <h3>Adicionar</h3>

        <select
          value={tipo}
          onChange={e => setTipo(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        >
          <option value="entrada">Entrada</option>
          <option value="saida">Saída</option>
        </select>

        <input
          placeholder="Valor"
          type="number"
          value={valor}
          onChange={e => setValor(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <input
          placeholder="Motivo"
          value={motivo}
          onChange={e => setMotivo(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <button onClick={adicionar} style={{ width: "100%", padding: 10 }}>
          Adicionar
        </button>

        <button
          onClick={resetar}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 10,
            background: "red",
            color: "#fff",
            border: "none"
          }}
        >
          Resetar tudo
        </button>
      </div>

      <h3>Histórico</h3>

      {registros.map((r, i) => (
        <div key={i} style={{
          borderBottom: "1px solid #222",
          padding: 10
        }}>
          <div style={{ fontSize: 12, color: "#aaa" }}>
            {new Date(r.data).toLocaleDateString()} - {r.motivo}
          </div>

          <div style={{
            color: r.tipo === "entrada" ? "#00ff88" : "#ff4d4d"
          }}>
            {r.tipo === "entrada" ? "+" : "-"} R$ {r.valor}
          </div>
        </div>
      ))}
    </div>
  );
}