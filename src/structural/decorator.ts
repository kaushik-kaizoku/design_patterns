interface Coffee {
  cost() : number;
  description() : string;
}

class SimpleCoffee implements Coffee {
  cost () {
    return 100;
  }

  description(): string {
    return "This is a simple coffee";
  }
}

class CoffeeDecorator implements Coffee {
  constructor(protected coffee: Coffee) {}

  cost() {
    return this.coffee.cost();
  }

  description(): string {
    return this.coffee.description();
  }
}

class MilkDecorator extends CoffeeDecorator {
  cost () {
    return this.coffee.cost() + 20 ;
  }

  description(): string {
    return `${this.coffee.description()} with Milk`;
  }
}

class SugarDecorator extends CoffeeDecorator {
  cost () {
    return this.coffee.cost() + 10 ;
  }

  description(): string {
    return `${this.coffee.description()} with Sugar`;
  }
}

export type { Coffee };
export {
  SimpleCoffee,
  MilkDecorator,
  SugarDecorator
};