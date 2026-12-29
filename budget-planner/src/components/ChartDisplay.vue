<template>
  <div>
    <line-chart
      v-if="charttype === 'Line' && hasData"
      :height="200"
      :chart-data="datacollection"
      :options="options"
    ></line-chart>
    <doughnut-chart
      v-if="charttype === 'Pie' && hasData"
      :height="200"
      :chart-data="datacollection"
      :options="options"
    ></doughnut-chart>
    <bar-chart
      v-if="charttype === 'Bar' && hasData"
      :height="200"
      :chart-data="datacollection"
      :options="options"
    ></bar-chart>
    <polar-area
      v-if="charttype === 'PolarArea' && hasData"
      :height="200"
      :chart-data="datacollection"
      :options="options"
    ></polar-area>
  </div>
</template>

<script>
import LineChart from "./ChartTypes/LineChart.js";
import DoughnutChart from "./ChartTypes/DoughnutChart.js";
import BarChart from "./ChartTypes/BarChart.js";
import PolarArea from "./ChartTypes/PolarArea.js";

export default {
  name: "ChartDisplay",
  components: {
    LineChart,
    DoughnutChart,
    BarChart,
    PolarArea
  },
  props: ["charttype", "chartdata", "displayType", "chartlabels"],
  data() {
    return {
      datacollection: {
        labels: [],
        datasets: []
      },
      options: null
    };
  },
  computed: {
    hasData() {
      return (
        this.datacollection &&
        Array.isArray(this.datacollection.datasets) &&
        this.datacollection.datasets.length > 0
      );
    }
  },
  mounted() {
    this.fillData();
    this.fillOptions();
  },
  watch: {
    chartdata: {
      handler() {
        this.fillData();
        this.fillOptions();
      },
      deep: true
    },
    chartlabels: {
      handler() {
        this.fillData();
      },
      deep: true
    },
    displayType() {
      this.fillOptions();
    }
  },
  methods: {
    fillData() {
      this.datacollection = {
        labels: this.chartlabels || [],
        datasets: [
          {
            label: "Spending Chart",
            backgroundColor: [
              "#f87979",
              "#29b527",
              "#8987b9",
              "#45729e",
              "#d6ad24",
              "#73d3e4",
              "#D4F586"
            ],
            data: this.chartdata || []
          }
        ]
      };
    },
    getRandomInt() {
      return Math.floor(Math.random() * (50 - 5 + 1)) + 5;
    },
    fillOptions() {
      const displayType = this.displayType;
      this.options = {
        plugins: {
          title: {
            display: true,
            text: "Budgeting Chart Information"
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                const labels = context.chart.data.labels || [];
                const data = context.dataset.data || [];
                const index = context.dataIndex;
                if (displayType === "money") {
                  const sum = data.reduce((total, n) => total + +n, 0);
                  const label = labels[index];
                  const value = data[index];
                  const percentage = sum
                    ? ((value / sum) * 100).toFixed(2)
                    : "0.00";
                  return (
                    label +
                    ": $" +
                    value +
                    " | " +
                    percentage +
                    "% of spending"
                  );
                } else if (displayType === "percent") {
                  return (
                    labels[index] +
                    ": " +
                    data[index] +
                    "% of monthly income"
                  );
                }
                return labels[index] + ": " + data[index];
              }
            }
          }
        }
      };
    }
  }
};
</script>

<style>
.small {
  max-width: 600px;
  margin: 150px auto;
}
</style>
