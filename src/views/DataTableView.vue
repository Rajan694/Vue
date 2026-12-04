<!--
  src/views/DataTableView.vue — Module 7A: DataTables.net + Bootstrap 5 + Excel Export

  Concepts demonstrated (from daterangeandTable/src/views/tableSort.vue):
  1. Integrating a jQuery/DOM-based library (`datatables.net-vue3`) in Vue 3
  2. Registering plugins (`DataTable.use(DataTablesLib)`) and `jszip` for Excel export
  3. Configuring `options` (paging, searching, ordering, select, lengthMenu, dom, buttons)
  4. Rendering table rows cleanly with `v-for`
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 7A — daterangeandTable"
      title="Interactive DataTable & Excel Export"
      description="Search, sort, paginate, select rows, and export table data to an Excel (.xlsx) file using datatables.net-vue3 and jszip."
      source-path="src/views/DataTableView.vue"
      :concepts="[
        'datatables.net-vue3',
        'datatables.net-bs5',
        'Sorting & Searching',
        'Row Selection',
        'Excel Export (jszip)',
      ]"
    />

    <div class="card">
      <div class="card-body table-responsive">
        <DataTable
          class="table table-striped table-hover table-bordered align-middle w-100"
          :options="options"
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Position</th>
              <th>Office</th>
              <th>Age</th>
              <th>Start date</th>
              <th>Salary</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="emp in employees" :key="emp.name">
              <td>{{ emp.name }}</td>
              <td>{{ emp.position }}</td>
              <td>{{ emp.office }}</td>
              <td>{{ emp.age }}</td>
              <td>{{ emp.startDate }}</td>
              <td>{{ emp.salary }}</td>
            </tr>
          </tbody>
        </DataTable>
      </div>
    </div>
  </div>
</template>

<script setup>
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import DataTable from "datatables.net-vue3";
import DataTablesLib from "datatables.net-bs5";
import "datatables.net-select";
import "datatables.net-buttons";
import "datatables.net-buttons/js/buttons.html5";
import jszip from "jszip";

// Register Bootstrap 5 DataTables core & attach JSZip for Excel (.xlsx) export
DataTable.use(DataTablesLib);
DataTablesLib.Buttons.jszip(jszip);

// DataTables configuration object passed via `:options`
const options = {
  paging: true,
  searching: true,
  ordering: true,
  select: true,
  responsive: true,
  lengthMenu: [5, 10, 20, 50],
  // `dom` controls layout: lengthMenu (l), Buttons (B), filter (f), table (r t), info (i), paging (p)
  dom: '<"d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"lBf>rt<"d-flex flex-wrap justify-content-between align-items-center mt-3"ip>',
  buttons: {
    buttons: [
      {
        extend: "excel",
        text: "Save as Excel",
        filename: "employees_data",
        className: "btn btn-success btn-sm",
      },
    ],
  },
};

const employees = [
  { name: "Tiger Nixon", position: "System Architect", office: "Edinburgh", age: 61, startDate: "2011-04-25", salary: "$320,800" },
  { name: "Garrett Winters", position: "Accountant", office: "Tokyo", age: 63, startDate: "2011-07-25", salary: "$170,750" },
  { name: "Ashton Cox", position: "Junior Technical Author", office: "San Francisco", age: 66, startDate: "2009-01-12", salary: "$86,000" },
  { name: "Cedric Kelly", position: "Senior Javascript Developer", office: "Edinburgh", age: 22, startDate: "2012-03-29", salary: "$433,060" },
  { name: "Airi Satou", position: "Accountant", office: "Tokyo", age: 33, startDate: "2008-11-28", salary: "$162,700" },
  { name: "Brielle Williamson", position: "Integration Specialist", office: "New York", age: 61, startDate: "2012-12-02", salary: "$372,000" },
  { name: "Herrod Chandler", position: "Sales Assistant", office: "San Francisco", age: 59, startDate: "2012-08-06", salary: "$137,500" },
  { name: "Rhona Davidson", position: "Integration Specialist", office: "Tokyo", age: 55, startDate: "2010-10-14", salary: "$327,900" },
  { name: "Colleen Hurst", position: "Javascript Developer", office: "San Francisco", age: 39, startDate: "2009-09-15", salary: "$205,500" },
  { name: "Sonya Frost", position: "Software Engineer", office: "Edinburgh", age: 23, startDate: "2008-12-13", salary: "$103,600" },
  { name: "Jena Gaines", position: "Office Manager", office: "London", age: 30, startDate: "2008-12-19", salary: "$90,560" },
  { name: "Quinn Flynn", position: "Support Lead", office: "Edinburgh", age: 22, startDate: "2013-03-03", salary: "$342,000" },
  { name: "Charde Marshall", position: "Regional Director", office: "San Francisco", age: 36, startDate: "2008-10-16", salary: "$470,600" },
  { name: "Haley Kennedy", position: "Senior Marketing Designer", office: "London", age: 43, startDate: "2012-12-18", salary: "$313,500" },
  { name: "Tatyana Fitzpatrick", position: "Regional Director", office: "London", age: 19, startDate: "2010-03-17", salary: "$385,750" },
  { name: "Michael Silva", position: "Marketing Designer", office: "London", age: 66, startDate: "2012-11-27", salary: "$198,500" },
  { name: "Paul Byrd", position: "Chief Financial Officer (CFO)", office: "New York", age: 64, startDate: "2010-06-09", salary: "$725,000" },
  { name: "Gloria Little", position: "Systems Administrator", office: "New York", age: 59, startDate: "2009-04-10", salary: "$237,500" },
  { name: "Bradley Greer", position: "Software Engineer", office: "London", age: 41, startDate: "2012-10-13", salary: "$132,000" },
  { name: "Dai Rios", position: "Personnel Lead", office: "Edinburgh", age: 35, startDate: "2012-09-26", salary: "$217,500" },
];
</script>

<style>
@import "datatables.net-bs5";
@import "datatables.net-select-dt";
</style>
