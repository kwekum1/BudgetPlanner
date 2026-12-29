<template>
  <div class="HousingExpensesDiv form-group">
    <h3>Housing Expenses</h3>
    <table class="table">
      <tr>
        <td>
          <label>Mortgage/Rent</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="MortgageRent" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Property Taxes</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="PropertyTaxes" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Home Maintence</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="HomeMaintence" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Home Owners Insurance</label>
        </td>
        <td>
          <input
            type="number"
            class="form-control"
            v-model="HomeOwnersInsurance"
          />
        </td>
      </tr>
      <tr>
        <td>
          <label>Home Utilities</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="HomeUtilities" />
        </td>
      </tr>
    </table>

    <span>
      <b style="padding-right: 2em; font-size: 2em">{{
        toCurrency(HousingExpenseTotal)
      }}</b>
      <button class="btn btn-light btn-sm" v-on:click="ResetHousingExpenses()">
        Reset Housing Expenses
      </button>
    </span>
  </div>
</template>

<script>
import { toCurrency, VerifyFloat } from "@/utils/currency";

export default {
  name: "HousingExpenses",
  data() {
    return {
      MortgageRent: "",
      PropertyTaxes: "",
      HomeMaintence: "",
      HomeOwnersInsurance: "",
      HomeUtilities: ""
    };
  },
  computed: {
    HousingExpenseTotal() {
      var total =
        +VerifyFloat(this.MortgageRent) +
        +VerifyFloat(this.PropertyTaxes) +
        +VerifyFloat(this.HomeMaintence) +
        +VerifyFloat(this.HomeOwnersInsurance) +
        +VerifyFloat(this.HomeUtilities);
      this.$emit("inputData", total);
      return total;
    }
  },
  methods: {
    toCurrency,
    VerifyFloat,
    ResetHousingExpenses() {
      this.MortgageRent = "";
      this.PropertyTaxes = "";
      this.HomeMaintence = "";
      this.HomeOwnersInsurance = "";
      this.HomeUtilities = "";
    }
  }
};
</script>
