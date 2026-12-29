<template>
  <div>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script>
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

export default {
  name: "LegacyChart",
  mounted() {
    // Unused legacy helper chart; kept so the file still builds on Chart.js 4.
    const ctx = this.$refs.canvas.getContext("2d");
    new ChartJS(ctx, {
      type: "bar",
      data: {
        labels: [],
        datasets: [{ label: "Spending", data: [] }]
      }
    });
  }
};
</script>
