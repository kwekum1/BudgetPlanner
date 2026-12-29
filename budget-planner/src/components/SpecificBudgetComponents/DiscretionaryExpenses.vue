<template>
  <div class="DiscretionaryExpenses">
    <h3>Discretionary Expenses</h3>
    <table class="table">
      <tr>
        <td>
          <label>Cable/Phone/Internet</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="CablePhoneInternet" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Dining Out</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="DiningOut" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Recreation Club Dues</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="RecClubDues" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Movies/Sporting Events</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="MoviesAndEvents" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Hobbies</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="Hobbies" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Vacation/Travel</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="Vacay" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Gifts/Contributions</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="Gifts" />
        </td>
      </tr>
      <tr>
        <td>
          <label>Misc.</label>
        </td>
        <td>
          <input type="number" class="form-control" v-model="Misc" />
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
      <tr>
        <td>
          <input placeholder="Other (Text In Value)" />
        </td>
        <td>
          <input class="form-control" v-model="Other2" />
        </td>
      </tr>
      <tr>
        <td>
          <input placeholder="Other (Text In Value)" />
        </td>
        <td>
          <input class="form-control" v-model="Other3" />
        </td>
      </tr>
      <tr>
        <td>
          <input placeholder="Other (Text In Value)" />
        </td>
        <td>
          <input class="form-control" v-model="Other4" />
        </td>
      </tr>
    </table>

    <span>
      <b style="padding-right:2em; font-size: 2em">{{ toCurrency(DiscretionaryExpenseTotal) }}</b>
      <button
        class="btn btn-light btn-sm"
        v-on:click="ResetDiscretionaryExpenses()"
      >
        Reset Discretionary Expenses
      </button>
    </span>
  </div>
</template>

<script>
import { toCurrency, VerifyFloat } from "@/utils/currency";

export default {
  name: "DiscretionaryExpenses",
  data() {
    return {
      CablePhoneInternet: "",
      DiningOut: "",
      RecClubDues: "",
      MoviesAndEvents: "",
      Hobbies: "",
      Vacay: "",
      Gifts: "",
      Misc: "",
      Other1: "",
      Other2: "",
      Other3: "",
      Other4: "",
      count: 0
    };
  },
  computed: {
    DiscretionaryExpenseTotal() {
      var total =
        +VerifyFloat(this.CablePhoneInternet) +
        +VerifyFloat(this.DiningOut) +
        +VerifyFloat(this.RecClubDues) +
        +VerifyFloat(this.MoviesAndEvents) +
        +VerifyFloat(this.Hobbies) +
        +VerifyFloat(this.Vacay) +
        +VerifyFloat(this.Gifts) +
        +VerifyFloat(this.Misc) +
        +VerifyFloat(this.Other1) +
        +VerifyFloat(this.Other2) +
        +VerifyFloat(this.Other3) +
        +VerifyFloat(this.Other4);
      this.$emit("inputData", total);
      return total;
    }
  },
  methods: {
    toCurrency,
    VerifyFloat,
    increment() { this.count++; },
    ResetDiscretionaryExpenses() {
      this.CablePhoneInternet = "";
      this.DiningOut = "";
      this.RecClubDues = "";
      this.MoviesAndEvents = "";
      this.Hobbies = "";
      this.Vacay = "";
      this.Gifts = "";
      this.Misc = "";
      this.Other1 = "";
      this.Other2 = "";
      this.Other3 = "";
      this.Other4 = "";
    }
  }
};
</script>
