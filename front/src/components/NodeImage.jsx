import { Handle, Position } from "reactflow";

export default function NodeImage({ data }) {
  return (
    <div className="relative p-3 bg-blue-100 border border-blue-400 rounded shadow w-60">

      {/* Delete Button */}
      <button
        onClick={data.delete}
        className="absolute top-1 right-1 text-red-700 font-bold"
      >
        ✕
      </button>

      <strong>Imagem</strong>

      <input
        type="text"
        className="w-full mt-2 p-2 rounded"
        placeholder="URL da imagem..."
        value={data.url}
        onChange={(e) => data.updateUrl(e.target.value)}
      />

      {data.url && (
        <img src={data.url} alt="preview" className="mt-2 w-full rounded" />
      )}

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
