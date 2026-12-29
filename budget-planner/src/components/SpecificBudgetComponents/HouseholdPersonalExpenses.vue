<template>
  <div class="HouseholdandPersonalExpenses">
    <h3>Household and Personal Expenses</h3>
    <table class="table table-striped">
      <tr v-for="item in $store.getters.TemplateBudgetExpenses(4)" v-bind:key="item.Id">
        <td>{{ item.ExpenseTitle }}</td>
        <td>
          <input class="form-control" type="number" v-model="item.BudgetPrice" />
        </td>
      </tr>
      <tr v-for="item in $store.getters.UserBudgetExpenses(4)" v-bind:key="item.Id">
        <td>
          <input placeholder="(Name of Expense)" v-model="item.ExpenseTitle" />
        </td>
        <td>
          <input class="form-control" type="number" v-model="item.BudgetPrice" />
        </td>
        <td>
          <font-awesome-icon v-on:click="RemoveItem(item)" style="cursor: pointer" icon="trash" />
        </td>
      </tr>
      <tr v-if="$store.getters.UserBudgetExpenses(4).length < 3">
        <td>
          <button v-on:click="AddNewCustomExpense()">Add additional expense</button>
        </td>
      </tr>
    </table>

    <span>
      <b style="padding-right:2em; font-size: 2em">
        {{ toCurrency(CalculateTotal) }}
      </b>
      <button
        class="btn btn-light btn-sm"
        v-on:click="ResetHouseholdandPersonalExpenses()"
      >Reset Household Expenses</button>
    </span>
  </div>
</template>

<script>
import { toCurrency, VerifyFloat } from "@/utils/currency";

class ExpenseItem {
  constructor(id, expenseTitle, budgetPrice, template, budgetTypeId, budgetType) {
    this.Id = id;
    this.ExpenseTitle = expenseTitle;
    this.BudgetPrice = budgetPrice;
    this.Template = template;
    this.BudgetType = budgetType;
    this.BudgetTypeId = budgetTypeId;
  }
}

export default {
  name: "HouseholdandPersonalExpenses",
  methods: {
    toCurrency,
    VerifyFloat,
    AddNewCustomExpense() {
      this.$store.commit(
        "AddNewCustomExpense",
        new ExpenseItem(Math.round(Math.random() * 1000), "", "", false, 4, { Id: 4, Type: "Household" })
      );
    },
    RemoveItem(item) {
      this.$store.commit("RemoveCustomExpenseItem", item);
    },
    ResetHouseholdandPersonalExpenses() {
      this.$store.commit("ResetSelectedExpenses", 4);
    }
  },
  computed: {
    CalculateTotal() {
      var objectArrayTotal = this.$store.getters.CalculateSelectedExpensesTotal(4);
      this.$emit("inputData", objectArrayTotal);
      return objectArrayTotal;
    }
  }
};
</script>
