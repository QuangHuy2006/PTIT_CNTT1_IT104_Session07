class Employee {
  name: string;
  protected company: string;
  private phone: string;
  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }
  getPhone() {
    return this.phone;
  }
  printInfo(): void {
    console.log(
      `Name: ${this.name}, Company: ${this.company}, Phone: ${this.getPhone()}`
    );
  }
}
class Manager extends Employee {
  teamSize: number;
  constructor(name: string, company: string, phone: string, teamSize: number) {
    super(name, company, phone);
    this.teamSize = teamSize;
  }
  printTeamSize() {
    console.log(this.teamSize);
  }
}
const newManager = new Manager("Nguyen Van A", "Toyota", "0123456789", 5);
newManager.printInfo();
newManager.printTeamSize();
