class Account {
  accountNumber: number;
  protected balance: number;
  protected history: string[] = [];
  protected status: boolean;
  constructor(
    accountNumber: number,
    balance: number,
    status: boolean
  ) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.status = status;
  }
  deposit(amount: number) {
    this.history.push(`Đã chuyển ${amount} vào tài khoản`);
    return (this.balance += amount);
  }
  withdraw(amount: number) {
    if (this.balance === 0) {
      console.log("Tài khoản không đủ để rút");
    } else {
      this.history.push(`Đã rút ${amount} khỏi tài khoản`);
      this.balance -= amount;
      return amount;
    }
  }
  showHistory() {
    this.history.forEach((historyAct) => {
      console.log(historyAct);
    });
  }
}
class SavingAccount extends Account {
  interestRate: number;
  constructor(
    accountNumber: number,
    balance: number,
    status: boolean,
    interestRate: number
  ) {
    super(accountNumber, balance, status);
    this.interestRate = interestRate;
  }
}
class CheckingAccount extends Account{
    overdraftLimit : number;
    constructor(
    accountNumber: number,
    balance: number,
    status: boolean,
    overdraftLimit: number
  ) {
    super(accountNumber, balance, status);
    this.overdraftLimit = overdraftLimit;
  }
  withdraw(amount: number): number | undefined {
      if (this.balance === this.overdraftLimit) {
      console.log("Tài khoản đã rút đạt hạn mức");
    } else {
      this.history.push(`Đã rút ${amount} khỏi tài khoản`);
      this.balance -= amount;
      return amount;
    }
  }
}
const acc = new SavingAccount(123456789, 1000000, true, 5/100);
acc.deposit(50000);
acc.withdraw(1050000);
acc.withdraw(10000);
acc.showHistory();