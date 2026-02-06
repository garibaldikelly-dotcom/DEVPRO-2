import { Bar } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

export default function Charts({ tasks }) {
  const data = {
    labels: ["Todo", "Progress", "Review", "Done"],
    datasets: [{
      label: "Tareas",
      data: [
        tasks.filter(t => t.status === "todo").length,
        tasks.filter(t => t.status === "progress").length,
        tasks.filter(t => t.status === "review").length,
        tasks.filter(t => t.status === "done").length
      ]
    }]
  };

  return <Bar data={data} />;
}
