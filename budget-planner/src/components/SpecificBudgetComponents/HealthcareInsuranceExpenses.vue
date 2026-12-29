<template>
  <div class="HealthcareInsuranceExpenses">
    <h3>Healthcare/Insurance Expenses</h3>
    <table class="table">
      <tr>
        <td>
          <label>Health Insurance</label>
        </td>
        <td>
          <input class="form-control" v-model="HealthInsurance" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Life Insurance</label>
        </td>
        <td>
          <input class="form-control" v-model="LifeInsurance" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Disability Income Insurance</label>
        </td>
        <td>
          <input class="form-control" v-model="DisabilityIncomeInsurance" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Long-term Care Insurance</label>
        </td>
        <td>
          <input class="form-control" v-model="LongtermCareLicense" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Medical/Dental/Drugs</label>
        </td>
        <td>
          <input class="form-control" v-model="MedicalDentalDrugs" />
        </td>
      </tr>
      <tr>
        <td>
          <input placeholder="Other (Text In Value)" />
        </td>
        <td>
          <input class="form-control" v-model="Other" />
        </td>
      </tr>
    </table>

    <span>
      <b style="padding-right:2em; font-size: 2em">{{ toCurrency(HealthcareExpenseTotal) }}</b>
      <button
        class="btn btn-light btn-sm"
        v-on:click="ResetHealthcareExpenses()"
      >
        Reset Healthcare Expenses
      </button>
    </span>
  </div>
</template>

<script>
import { toCurrency, VerifyFloat } from "@/utils/currency";

export default {
  name: "HealthcareInsuranceExpenses",
  data() {
    return {
      HealthInsurance: "",
      LifeInsurance: "",
      DisabilityIncomeInsurance: "",
      LongtermCareLicense: "",
      MedicalDentalDrugs: "",
      Other: "",
      count: 0
    };
  },
  computed: {
    HealthcareExpenseTotal() {
      var total =
        +VerifyFloat(this.HealthInsurance) +
        +VerifyFloat(this.LifeInsurance) +
        +VerifyFloat(this.DisabilityIncomeInsurance) +
        +VerifyFloat(this.LongtermCareLicense) +
        +VerifyFloat(this.MedicalDentalDrugs) +
        +VerifyFloat(this.Other);
      this.$emit("inputData", total);
      return total;
    }
  },
  methods: {
    toCurrency,
    VerifyFloat,
    increment() { this.count++; },
    ResetHealthcareExpenses() {
      this.HealthInsurance = "";
      this.LifeInsurance = "";
      this.DisabilityIncomeInsurance = "";
      this.LongtermCareLicense = "";
      this.MedicalDentalDrugs = "";
      this.Other = "";
    }
  }
};
</script>
