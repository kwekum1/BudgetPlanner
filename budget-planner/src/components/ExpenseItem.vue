<script>
export default {
  name: "ExpenseItem",
  props: {
    Id: { type: Number, default: 0 },
    ExpenseTitle: { type: String, default: "" },
    BudgetPrice: { type: String, default: "" },
    Template: { type: Boolean, default: false },
    BudgetTypeId: { type: Number, default: 0 },
    BudgetType: { type: Object, default: () => ({}) }
  }
};
</script>
