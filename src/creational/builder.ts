class User {
  name?: string;
  email?: string;
  age?: number;
  address?: string;

  showInfo() {
    console.log(`UserInfo: ${this.name}, Email: ${this.email}, Age: ${this.age} `);
  }
}

class UserBuilder {
  private user: User;

  constructor() {
    this.user = new User();
  }

  setName(name: string) {
    this.user.name = name;
    return this;
  }

  setEmail(email: string) {
    this.user.email = email;
    return this;
  }

  setAge(age: number) {
    this.user.age = age;
    return this;
  }

  setAddress(address: string) {
    this.user.address = address;
    return this;
  }

  build(): User {
    if(!this.user.name){
      throw new Error("Name is required!");
    } 
    if(!this.user.email){
      throw new Error("Email is required!");
    }
    return this.user;
  }  
}

export { UserBuilder };