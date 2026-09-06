class Admin {
  constructor(username, email, password) {
    // (constructor) adalah syntax wajib
    this.username = username; // (this) adalah syntax wajib
    this.email = email;
    this.password = password;
  }

  printOut() {
    return 'Hello Admin';
  }
}

const admin1 = new Admin('Invernooo', 'ariviano@gmail.com', '12345');

console.log(admin1);
console.log(admin1.printOut());
