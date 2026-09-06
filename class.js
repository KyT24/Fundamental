class User {
  // CLASS DECLARATION
  greeting() {
    console.log('Hello world');
  }

  printData() {
    return 'User Data';
  }
}

const Student = class {
  // CLASS EXPRESSION
  greeting() {
    console.log('Hello student!');
  }
};

const user = new User();
const student = new Student();

user.greeting();
student.greeting();
console.log(user.printData());

// encapsulation
class bankAccount {
  #customername = '';
  #balance = 0;

  constructor(customername, balance) {
    this.#customername = customername;
    this.#balance = balance;
    object.freeze(this); // agar tidak bisa menambahkan property baru dari luar class
  }

  displayData() {
    return this.#customername;
  }
}

const customer1 = new bankAccount('riky', 10000);
console.log(customer1.displayData);
console.log(customer1);
