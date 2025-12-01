import { Handle, Position } from "reactflow";

export default function NodeQuestion({ data }) {
  return (
    <div className="relative p-3 bg-green-200 border border-green-600 rounded shadow w-60">

      {/* BOTÃO DE EXCLUIR */}
      <button
        onClick={data.delete}
        className="absolute top-1 right-1 text-red-700 font-bold"
      >
        ✕
      </button>

      <strong>Pergunta</strong>

      <textarea
        className="w-full mt-2 p-2 rounded"
        value={data.text}
        onChange={(e) => data.updateText(e.target.value)}
      />

      <div className="mt-2">
        <strong>Opções:</strong>
        {data.options.map((opt, i) => (
          <input
            key={i}
            className="w-full p-1 mb-1 rounded"
            value={opt}
            onChange={(e) => data.updateOption(i, e.target.value)}
          />
        ))}
      </div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
