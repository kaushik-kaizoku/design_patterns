interface Prototype<T> {
  clone(): T;
  cloneWithColor(newColor: string): T;
}

abstract class Shape implements Prototype<Shape> {
  x: number;
  y: number;
  color: string;

  constructor(x: number, y: number, color: string) {
    this.x = x;
    this.y = y;
    this.color = color;
  }

  abstract clone(): Shape;
  abstract cloneWithColor(newColor: string): Shape;

  showDetails() {
    console.log(
      `${this.constructor.name} at ${this.x}, ${this.y} with color: ${this.color}`
    );
  }
}

class Circle extends Shape {
  radius: number;

  constructor(x: number, y: number, color: string, radius: number) {
    super(x, y, color);
    this.radius = radius;
  }

  clone(): Circle {
    return new Circle(this.x, this.y, this.color, this.radius);
  }

  cloneWithColor(newColor: string): Circle {
    return new Circle(this.x, this.y, newColor, this.radius);
  }
}

class Rectangle extends Shape {
  width: number;
  height: number;

  constructor(
    x: number,
    y: number,
    color: string,
    width: number,
    height: number
  ) {
    super(x, y, color);
    this.width = width;
    this.height = height;
  }

  clone(): Rectangle {
    return new Rectangle(this.x, this.y, this.color, this.width, this.height);
  }

  cloneWithColor(newColor: string): Rectangle {
    return new Rectangle(this.x, this.y, newColor, this.width, this.height);
  }
}

class Triangle extends Shape {
  base: number;
  height: number;

  constructor(
    x: number,
    y: number,
    color: string,
    base: number,
    height: number
  ) {
    super(x, y, color);
    this.base = base;
    this.height = height;
  }

  clone(): Triangle {
    return new Triangle(this.x, this.y, this.color, this.base, this.height);
  }

  cloneWithColor(newColor: string): Triangle {
    return new Triangle(this.x, this.y, newColor, this.base, this.height);
  }
}

export { Circle, Rectangle, Triangle };