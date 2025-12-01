import { Handle, Position } from "reactflow";

export default function NodeVideo({ data }) {
  return (
    <div className="relative p-3 bg-purple-100 border border-purple-400 rounded shadow w-60">

      {/* Delete Button */}
      <button
        onClick={data.delete}
        className="absolute top-1 right-1 text-red-700 font-bold"
      >
        ✕
      </button>

      <strong>Vídeo</strong>

      <input
        type="text"
        className="w-full mt-2 p-2 rounded"
        placeholder="URL do vídeo (MP4/Youtube)..."
        value={data.url}
        onChange={(e) => data.updateUrl(e.target.value)}
      />

      {data.url && (
        <video controls className="mt-2 w-full rounded">
          <source src={data.url} />
        </video>
      )}

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
