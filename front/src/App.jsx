import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import FlowEditor from "./components/FlowEditor";

export default function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const saveFlow = async () => {
    const payload = { nodes, edges };

    await fetch("http://localhost:3001/save-flow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    alert("Fluxo salvo com sucesso!");
  };

  return (
    <div className="flex h-screen w-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Área do Flow + Botão */}
      <div className="flex flex-col flex-1">

        {/* Botão de Salvar */}
        <div className="p-3 border-b bg-gray-100">
          <button
            onClick={saveFlow}
            className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
          >
            💾 Salvar / Integrar
          </button>
        </div>

        {/* Flow Editor */}
        <FlowEditor
          nodes={nodes}
          setNodes={setNodes}
          edges={edges}
          setEdges={setEdges}
        />
      </div>
    </div>
  );
}
