<template>
  <div class="TransportationExpenses">
    <h3>Transportation Expenses</h3>
    <table class="table">
      <tr>
        <td>
          <label>Auto Payments</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="AutoPayments" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Auto Insurance</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="AutoInsurance" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Gas</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="Gas" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Maintenance/License</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="MaintenanceLicense" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Parking/Tolls/Bus/Train</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="ParkingTollsBusTrain" />
        </td>
      </tr>
      <tr>
        <td>
          <input type="number" placeholder="Other (Text In Value)" />
        </td>
        <td>
          <input class="form-control" v-model="Other" />
        </td>
      </tr>
    </table>

    <span>
      <b style="padding-right:2em; font-size: 2em">{{ toCurrency(TransportationExpenseTotal) }}</b>
      <button
        class="btn btn-light btn-sm"
        v-on:click="ResetTransportationExpenses()"
      >
        Reset Transportation Expenses
      </button>
    </span>
  </div>
</template>

<script>
import { toCurrency, VerifyFloat } from "@/utils/currency";

export default {
  name: "TransportationExpenses",
  data() {
    return {
      AutoPayments: "",
      AutoInsurance: "",
      Gas: "",
      MaintenanceLicense: "",
      ParkingTollsBusTrain: "",
      Other: "",
      count: 0
    };
  },
  computed: {
    TransportationExpenseTotal() {
      var total =
        +VerifyFloat(this.AutoPayments) +
        +VerifyFloat(this.AutoInsurance) +
        +VerifyFloat(this.Gas) +
        +VerifyFloat(this.MaintenanceLicense) +
        +VerifyFloat(this.ParkingTollsBusTrain) +
        +VerifyFloat(this.Other);
      this.$emit("inputData", total);
      return total;
    }
  },
  methods: {
    toCurrency,
    VerifyFloat,
    increment() { this.count++; },
    ResetTransportationExpenses() {
      this.AutoPayments = "";
      this.AutoInsurance = "";
      this.Gas = "";
      this.MaintenanceLicense = "";
      this.ParkingTollsBusTrain = "";
      this.Other = "";
    }
  }
};
</script>
