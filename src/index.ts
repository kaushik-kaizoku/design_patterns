/* Singleton Pattern
import { Singleton } from "./creational/singleton";

console.log("=== Singleton Pattern Example ===");

const logger1 = Singleton.getInstance();
const logger2 = Singleton.getInstance();

logger1.log("First log message.");
logger2.log("Second log message.");

// Compare the instances
console.log("Are both instances same?", logger1 === logger2);

*/

/* Builder Pattern 
import { UserBuilder } from "./creational/builder";

console.log("=== Builder Pattern Example ===");

let first_user;

try {
  first_user = new UserBuilder()
  .setName("Raj")
  .setEmail("kunal@gmail.com")
  .setAge(24)
  .setAddress("Hyderabad")
  .build();
} catch (error: any) {
  console.error(error.message); // → "Name is required!"
}
    
// Show user deatails
if(first_user) {
  first_user.showInfo();
}
      
*/

/* Prototype Pattern
import { Circle, Rectangle, Triangle } from "./creational/prototype";
     
console.log("=== Protoype Pattern Example ===");

const circle1 = new Circle(10, 20, "red", 15);
circle1.showDetails();

const circle2 = circle1.clone();
circle2.color = "blue"; // modify the clone

console.log("After cloning and modifying:");
circle1.showDetails();
circle2.showDetails();

const rect1 = new Rectangle(5, 5, "green", 10, 20);
const rect2 = rect1.clone();

console.log("Rectangle clones:");
rect1.showDetails();
rect2.showDetails();

const tri1 = new Triangle(5, 5, "purple", 10, 20);
const tri2 = tri1.clone();
tri2.color = "pink"

console.log("Triangle clones:");
tri1.showDetails();
tri2.showDetails();
     
console.log("----------------------");

const shapes = [circle1, rect1, tri1];
const clones: any[] = [];
shapes.map(s => {
  const clone = s.clone();
  clone.color = "black";
  clones.push(clone);
});

clones.map(c => c.showDetails());

console.log("----------------------");

const brownCircle = circle1.cloneWithColor("brown"); 
const brownRect = rect1.cloneWithColor("brown"); 
const brownTri = tri1.cloneWithColor("brown"); 

brownCircle.showDetails();
brownRect.showDetails();
brownTri.showDetails();

*/

/* Adapter Pattern
import { PaymentProcessor, PayPalPayment, StripeAdapter, StripePayment } from "./structural/adapter";
 
console.log("=== Adapter Pattern Example ===");

function processPayment(processor: PaymentProcessor, amount: number) {
  processor.pay(amount);
}

const paypal = new PayPalPayment();
processPayment(paypal, 100);

const stripe = new StripePayment();
const stripeAdapter = new StripeAdapter(stripe);
processPayment(stripeAdapter, 200);

*/

/* Factory Method Pattern
import { EmailFactory, PushFactory, SMSFactory } from "./creational/factory";

console.log("=== Factory Method Pattern Example ===");

const emailFactory = new EmailFactory();
emailFactory.notifyUser("Welcome to the app!");

const smsFactory = new SMSFactory();
smsFactory.notifyUser("Your OTP is 123456.");

const pushFactory = new PushFactory();
pushFactory.notifyUser("You have a new message.")

*/

/* Bridge Pattern 
import { AdvancedRemote, Radio, RemoteControl, TV } from "./structural/bridge";

const tv = new TV();
const radio = new Radio();

const tvRemote = new RemoteControl(tv);
tvRemote.togglePower();
tvRemote.volumeDown();
tvRemote.volumeUp();

const radioRemote = new AdvancedRemote(radio);
radioRemote.togglePower();
radioRemote.volumeUp();
radioRemote.mute();
radioRemote.togglePower();

tvRemote.togglePower();

*/

/* Facade Pattern 
import { ThirdPartyAPIFacade } from "./structural/facade";

const api = new ThirdPartyAPIFacade();

api.implementAuth();

*/

/* Decorator Pattern 
import { Coffee, SimpleCoffee, MilkDecorator, SugarDecorator } from "./structural/decorator";

let coffee: Coffee = new SimpleCoffee();
console.log(coffee.cost());
console.log(coffee.description());

coffee = new MilkDecorator(coffee);
console.log(coffee.cost());
console.log(coffee.description());

coffee = new SugarDecorator(coffee);
console.log(coffee.cost());
console.log(coffee.description());

*/

/* Abstract Factory Pattern
import { renderUI, LightThemeFactory, DarkThemeFactory } from "./creational/abstractFactory";

const lightFactory = new LightThemeFactory();
renderUI(lightFactory);

const darkFactory = new DarkThemeFactory();
renderUI(darkFactory);

*/

/* Composite Pattern */
import { File, Folder } from "./structural/composite";

const file1 = new File("res.pdf");
const file2 = new File("id.png");

const folder = new Folder("Documents");
folder.add(file1);
folder.add(file2);

const projects = new Folder("Projects");
projects.add(new File("portfolio.zip"));
projects.add(new File("todo.txt"));

const root = new Folder("Root");
root.add(folder);
root.add(projects);

root.show();
