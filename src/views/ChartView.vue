<!--
  src/views/ChartView.vue — Module 7C: Chart.js Multi-Ring Doughnut with vue-chartjs

  Concepts demonstrated (from daterangeandTable/src/views/ChartJ.vue):
  1. Tree-shakeable Chart.js registration (`ChartJS.register(...)`)
  2. Multi-dataset `<Doughnut :data="data" :options="options" />`
  3. Dynamic `circumference: (ctx) => ...` callback computing outer-ring arc sweep
     from the inner dataset's values
  4. Customizing Chart.js `legend`, `colors`, and `tooltip` plugins
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 7C — daterangeandTable"
      title="Chart.js Multi-Ring Doughnut (vue-chartjs)"
      description="Register only the Chart.js elements/plugins you need, render a multi-dataset Doughnut, and dynamically calculate ring circumference."
      source-path="src/views/ChartView.vue"
      :concepts="[
        'vue-chartjs',
        'ChartJS.register()',
        'Multi-dataset Doughnut',
        'circumference(ctx)',
        'Legend & Tooltip plugins',
      ]"
    />

    <div class="card">
      <div class="card-body">
        <div class="mx-auto" style="max-width: 520px; height: 420px">
          <Doughnut :data="chartData" :options="chartOptions" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Colors,
} from "chart.js";
import { Doughnut } from "vue-chartjs";

// Chart.js v4 is tree-shakeable: explicitly register every element & plugin used
ChartJS.register(ArcElement, Tooltip, Legend, Colors);

const chartData = {
  labels: ["January", "February", "March"],
  datasets: [
    {
      label: "Outer Ring (Proportional Circumference)",
      data: [30, 30, 30],
      // Dynamically compute the total arc degrees (out of 360) based on the inner dataset
      circumference: (ctx) => {
        const innerDataset = ctx.chart.data.datasets[ctx.datasetIndex + 1];
        const total = innerDataset.data.reduce((a, b) => a + b, 0);
        const firstSlice = innerDataset.data[0];
        const fullCircle = 360;
        return (firstSlice / total) * fullCircle;
      },
    },
    {
      label: "Inner Ring (Base Ratio 10 : 20)",
      data: [10, 20],
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  layout: {
    padding: { top: 10 },
  },
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        usePointStyle: true,
        color: "#808000",
        font: { size: 14 },
      },
    },
    colors: {
      forceOverride: true,
    },
    tooltip: {
      enabled: true,
      usePointStyle: true,
    },
  },
};
</script>
