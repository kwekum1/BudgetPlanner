import { defineComponent, h, computed } from "vue";
import { PolarArea } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale
} from "chart.js";

ChartJS.register(Title, Tooltip, Legend, ArcElement, RadialLinearScale);

export default defineComponent({
  name: "PolarAreaChart",
  components: { PolarArea },
  props: {
    chartData: {
      type: Object,
      required: true
    },
    options: {
      type: Object,
      default: () => ({})
    },
    height: {
      type: Number,
      default: 200
    }
  },
  setup(props) {
    const chartOptions = computed(() => ({
      responsive: true,
      maintainAspectRatio: false,
      ...props.options
    }));

    return () =>
      h(PolarArea, {
        data: props.chartData,
        options: chartOptions.value,
        style: { height: `${props.height}px` }
      });
  }
});
