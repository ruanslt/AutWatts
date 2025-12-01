import React, { useCallback } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  useNodesState,
  useEdgesState
} from "reactflow";
import "reactflow/dist/style.css";

import NodeMessage from "./NodeMessage";
import NodeQuestion from "./NodeQuestion";
import NodeImage from "./NodeImage";
import NodeVideo from "./NodeVideo";

const nodeTypes = {
  message: NodeMessage,
  question: NodeQuestion,
  image: NodeImage,
  video: NodeVideo
};

export default function FlowEditor() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // função para deletar um nó e remover edges conectadas
  const deleteNode = useCallback(
    (id) => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
    },
    [setNodes, setEdges]
  );

  // helper que cria as funções passadas dentro do `data` do node
  // assim garantimos que qualquer node criado terá as ações (update, delete, etc)
  const makeNodeData = useCallback(
    (id, type) => {
      const getDeleteFunction = () => () => deleteNode(id);

      if (type === "message") {
        return {
          text: "Nova mensagem",
          delete: getDeleteFunction(),
          update: (txt) =>
            setNodes((nds) =>
              nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, text: txt } } : n))
            )
        };
      }

      if (type === "question") {
        return {
          text: "Nova pergunta",
          options: ["Opção 1", "Opção 2"],
          delete: getDeleteFunction(),
          updateText: (txt) =>
            setNodes((nds) =>
              nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, text: txt } } : n))
            ),
          updateOption: (idx, val) =>
            setNodes((nds) =>
              nds.map((n) =>
                n.id === id
                  ? {
                      ...n,
                      data: {
                        ...n.data,
                        options: n.data.options.map((o, i) => (i === idx ? val : o))
                      }
                    }
                  : n
              )
            )
        };
      }

      if (type === "image" || type === "video") {
        return {
          url: "",
          delete: getDeleteFunction(),
          updateUrl: (url) =>
            setNodes((nds) =>
              nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, url } } : n))
            )
        };
      }

      // fallback genérico
      return {
        text: "Novo nó",
        delete: getDeleteFunction()
      };
    },
    [deleteNode, setNodes]
  );

  // conectar edges
  const onConnect = useCallback((params) => {
    setEdges((eds) => addEdge(params, eds));
  }, [setEdges]);

  // drop handler: cria node de acordo com tipo arrastado
  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      const type = e.dataTransfer.getData("node-type");
      if (!type) return;

      const id = String(Date.now());
      const position = { x: e.clientX - 300, y: e.clientY - 40 };

      const newNode = {
        id,
        position,
        type,
        data: makeNodeData(id, type)
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes, makeNodeData]
  );

  return (
    <div className="flex-1" onDrop={onDrop} onDragOver={(e) => e.preventDefault()}>
      <ReactFlow
        nodeTypes={nodeTypes}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
