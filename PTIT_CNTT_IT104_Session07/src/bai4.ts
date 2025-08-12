abstract class Person {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  abstract displayInfo(): void;
}
class Student extends Person {
  id: number;
  constructor(name: string, id: number) {
    super(name);
    this.id = id;
  }
  displayInfo(): void {
    console.log(this.id);
    console.log(this.name);
  }
}
class Teacher extends Person {
  subject: string;
  constructor(name: string, subject: string) {
    super(name);
    this.subject = subject;
  }
  displayInfo(): void {
    console.log(this.subject);
    console.log(this.name);
  }
}
const student = new Student("Nguyen Van A", 0);
const teacher = new Teacher("Nguyen Van A", "Toan");
student.displayInfo();
teacher.displayInfo();
