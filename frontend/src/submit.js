// submit.js

import {useState} from "react";
import {useStore} from "./store";
import {Alert} from "./Alert";

export const SubmitButton = () => {
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertData, setAlertData] = useState(false);
  const {nodes, edges} = useStore();

  const handleSubmit = async () => {
    try {
      const pipelineData = {
        nodes: nodes.map((node) => ({
          id: node.id,
          type: node.type,
          position: node.position,
          data: node.data,
        })),

        edges: edges.map((edge) => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle,
          targetHandle: edge.targetHandle,
        })),
      };

      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pipelineData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();

      setAlertData(result);
      setAlertOpen(true);

      setTimeout(() => {
        setAlertOpen(false);
      }, 5000);
    } catch (error) {
      console.log("Error submitting pipeline: ", error);
      alert(
        "Failed to analyze pipeline. Please check if the backend is running."
      );
    }
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <button onClick={handleSubmit} className="submit-button">
          Analyze Pipeline
        </button>
      </div>
      <Alert
        isOpen={alertOpen}
        onClose={() => setAlertOpen(false)}
        data={alertData}
      />
    </>
  );
};
