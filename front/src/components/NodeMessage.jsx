import { Handle, Position } from "reactflow";

export default function NodeMessage({ data }) {
  return (
    <div className="relative bg-white border rounded p-3 shadow w-60">

      {/* BOTÃO DE EXCLUIR */}
      <button
        onClick={data.delete}
        className="absolute top-1 right-1 text-red-600 font-bold"
      >
        ✕
      </button>

      <h3 className="font-bold">Mensagem</h3>

      <textarea
        className="w-full mt-2 p-2 rounded"
        value={data.text}
        onChange={(e) => data.update(e.target.value)}
      />

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
