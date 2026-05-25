import { AuthDecorator } from "./authDecorator";

console.log("\n===== DECORATOR PATTERN =====");

class ExpenseAPI {

  @AuthDecorator
  getExpenses() {
    console.log("Fetching Expenses...");
  }

  @AuthDecorator
  addExpense() {
    console.log("Adding Expense...");
  }
}

const api = new ExpenseAPI();

api.getExpenses();
api.addExpense();