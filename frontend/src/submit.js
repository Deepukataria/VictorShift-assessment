// submit.js
import {useRef, useState} from "react";
import {useStore} from "./store";
import {Alert} from "./Alert";

export const SubmitButton = () => {
  const {nodes, edges} = useStore();

  const [alertOpen, setAlertOpen] = useState(false);
  const [alertData, setAlertData] = useState(null);

  const timerRef = useRef(null);
  const remainingTimeRef = useRef(10000);
  const startTimeRef = useRef(null);

  const startTimer = () => {
    startTimeRef.current = Date.now();
    timerRef.current = setTimeout(() => {
      setAlertOpen(false);
    }, remainingTimeRef.current);
  };

  const pauseTimer = () => {
    if (!timerRef.current) return;
    clearTimeout(timerRef.current);
    remainingTimeRef.current -= Date.now() - startTimeRef.current;
  };

  const resumeTimer = () => {
    if (remainingTimeRef.current <= 0) return;
    startTimer();
  };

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
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(pipelineData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();

      setAlertData(result);
      setAlertOpen(true);

      remainingTimeRef.current = 5000;
      startTimer();
    } catch (error) {
      console.error("Error submitting pipeline:", error);
      alert("Backend not running or request failed.");
    }
  };

  return (
    <>
      <div style={{display: "flex", justifyContent: "center"}}>
        <button onClick={handleSubmit} className="submit-button">
          Analyze Pipeline
        </button>
      </div>

      <Alert
        isOpen={alertOpen}
        data={alertData}
        onClose={() => setAlertOpen(false)}
        onMouseEnter={pauseTimer}
        onMouseLeave={resumeTimer}
      />
    </>
  );
};
