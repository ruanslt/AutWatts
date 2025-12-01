export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white p-4">
      <h2 className="text-xl font-bold mb-4">Blocos</h2>

      <div
        draggable
        onDragStart={(e) => e.dataTransfer.setData("node-type", "message")}
        className="p-3 mb-3 cursor-grab bg-blue-600 rounded hover:bg-blue-700"
      >
        Mensagem
      </div>

      <div
        draggable
        onDragStart={(e) => e.dataTransfer.setData("node-type", "question")}
        className="p-3 cursor-grab bg-green-600 rounded hover:bg-green-700"
      >
        Pergunta
      </div>

      <div
        draggable
        onDragStart={(e) => e.dataTransfer.setData("node-type", "image")}
        className="p-2 bg-blue-200 border rounded cursor-pointer"
      >
        📷 Imagem
      </div>

      <div
        draggable
        onDragStart={(e) => e.dataTransfer.setData("node-type", "video")}
        className="p-2 bg-purple-200 border rounded cursor-pointer"
      >
        🎬 Vídeo
      </div>


    </div>
  );
}
