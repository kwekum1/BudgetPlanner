<template>
  <div class="card">
    <div class="card-header bg-warning">
      <h3>Saving And Investing</h3>
      <h6>(20%)</h6>
    </div>
    <div class="card-body">
      <div class="SavingAndInvesting">
        <table class="table">
          <tr>
            <td>
              <label>Emergency Fund</label>
            </td>
            <td>
              <input type="number" class="form-control" v-model="EmergencyFund" />
            </td>
          </tr>
          <tr>
            <td>
              <label>College Savings</label>
            </td>
            <td>
              <input type="number" class="form-control" v-model="CollegeSavings" />
            </td>
          </tr>
          <tr>
            <td>
              <label>Short/Mid-Term Needs</label>
            </td>
            <td>
              <input class="form-control" v-model="ShortMidNeeds" />
            </td>
          </tr>
          <tr>
            <td>
              <label>Retirement Savings</label>
            </td>
            <td>
              <input class="form-control" v-model="Retirement" />
            </td>
          </tr>
          <tr>
            <td>
              <label>Misc.</label>
            </td>
            <td>
              <input class="form-control" v-model="Misc" />
            </td>
          </tr>
          <tr>
            <td>
              <input placeholder="Other (Text In Value)" />
            </td>
            <td>
              <input class="form-control" v-model="Other1" />
            </td>
          </tr>
        </table>

        <span>
          <b style="padding-right:2em; font-size: 2em">{{ toCurrency(SavingAndInvestingTotal) }}</b>
          <button
            class="btn btn-light btn-sm"
            v-on:click="ResetSavingAndInvesting()"
          >
            Reset Saving And Investing
          </button>
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import { toCurrency, VerifyFloat } from "@/utils/currency";

export default {
  name: "SavingAndInvesting",
  data() {
    return {
      EmergencyFund: "",
      CollegeSavings: "",
      ShortMidNeeds: "",
      Retirement: "",
      Misc: "",
      Other1: "",
      count: 0
    };
  },
  computed: {
    SavingAndInvestingTotal() {
      var total =
        +VerifyFloat(this.EmergencyFund) +
        +VerifyFloat(this.CollegeSavings) +
        +VerifyFloat(this.ShortMidNeeds) +
        +VerifyFloat(this.Retirement) +
        +VerifyFloat(this.Misc) +
        +VerifyFloat(this.Other1);
      this.$emit("inputData", total);
      return total;
    }
  },
  methods: {
    toCurrency,
    VerifyFloat,
    increment() { this.count++; },
    ResetSavingAndInvesting() {
      this.EmergencyFund = "";
      this.CollegeSavings = "";
      this.ShortMidNeeds = "";
      this.Retirement = "";
      this.Misc = "";
      this.Other1 = "";
    }
  }
};
</script>
