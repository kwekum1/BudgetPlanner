<template>
  <div v-bind:id="IdTitle" class="ExpensesCharter">
    <h3>{{ BudgetCategoryTitle }}</h3>
    <h6 v-if="BudgetRecommendation && NumberActual">
      Recommended: {{ BudgetRecommendation }}% | Actual: {{ NumberActual }}%
    </h6>
    <h6 v-if="HeadingDetails">{{ HeadingDetails }}</h6>
    <table class="table table-striped">
      <tr
        v-for="item in $store.getters.TemplateBudgetExpenses(
          IdentifiedBudgetCategoryId
        )"
        v-bind:key="item.Id"
      >
        <td>{{ item.ExpenseTitle }}</td>
        <td>
          <input
            class="form-control"
            type="number"
            v-model="item.BudgetPrice"
          />
        </td>
      </tr>
      <tr
        v-for="item in $store.getters.UserBudgetExpenses(
          IdentifiedBudgetCategoryId
        )"
        v-bind:key="item.Id"
      >
        <td>
          <input placeholder="(Name of Expense)" v-model="item.ExpenseTitle" />
        </td>
        <td>
          <input
            class="form-control"
            type="number"
            v-model="item.BudgetPrice"
          />
        </td>
        <td>
          <font-awesome-icon
            v-on:click="RemoveItem(item)"
            style="cursor: pointer"
            icon="trash"
          />
        </td>
      </tr>
      <tr
        v-if="
          $store.getters.UserBudgetExpenses(IdentifiedBudgetCategoryId).length <
          3
        "
      >
        <td>
          <button v-on:click="AddNewCustomExpense()">
            Add additional expense
          </button>
        </td>
      </tr>
    </table>

    <span>
      <b style="padding-right: 2em; font-size: 2em">
        {{ toCurrency(CalculateTotal) }}
      </b>
      <button class="btn btn-light btn-sm" v-on:click="ResetExpenses()">
        Reset {{ BudgetCategoryTitle }}
      </button>
    </span>
    <br />
    <br />
  </div>
</template>

<script>
import { toCurrency, VerifyFloat } from "@/utils/currency";

class ExpenseItem {
  constructor(
    id,
    expenseTitle,
    budgetPrice,
    template,
    budgetTypeId,
    budgetType
  ) {
    this.Id = id;
    this.ExpenseTitle = expenseTitle;
    this.BudgetPrice = budgetPrice;
    this.Template = template;
    this.BudgetType = budgetType;
    this.BudgetTypeId = budgetTypeId;
  }
}

export default {
  name: "BudgetCategoryExpense",
  props: {
    BudgetCategoryTitle: String,
    BudgetRecommendation: Number,
    NumberActual: Number,
    IdentifiedBudgetCategoryId: Number,
    HeadingDetails: String
  },
  methods: {
    toCurrency,
    VerifyFloat,
    AddNewCustomExpense() {
      this.$store.commit(
        "AddNewCustomExpense",
        new ExpenseItem(
          Math.round(Math.random() * 1000),
          "",
          "",
          false,
          this.IdentifiedBudgetCategoryId,
          {}
        )
      );
    },
    RemoveItem(item) {
      this.$store.commit("RemoveCustomExpenseItem", item);
    },
    ResetExpenses() {
      this.$store.commit(
        "ResetSelectedExpenses",
        this.IdentifiedBudgetCategoryId
      );
    }
  },
  computed: {
    IdTitle() {
      return (
        this.BudgetCategoryTitle.trim().replace(/\s/g, "") +
        Math.round(Math.random() * 1000)
      );
    },
    CalculateTotal() {
      var objectArrayTotal = this.$store.getters.CalculateSelectedExpensesTotal(
        this.IdentifiedBudgetCategoryId
      );
      this.$emit("inputData", objectArrayTotal);
      return objectArrayTotal;
    }
  }
};
</script>
