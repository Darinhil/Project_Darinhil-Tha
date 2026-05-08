import Square from "./Square";
import Rectangle from "./Rectangle";
import Circle from "./Circle";

const square = new Square(0, 0, 5);

console.log("Square");
console.log("Width:", square.getWidth());
console.log("Height:", square.getHeight());
console.log("Area:", square.getArea());

console.log("----------------");

const rectangle = new Rectangle(0, 0, 10, 5);

console.log("Rectangle");
console.log("Width:", rectangle.getWidth());
console.log("Height:", rectangle.getHeight());
console.log("Area:", rectangle.getArea());

console.log("----------------");

const circle = new Circle(0, 0, 3);

console.log("Circle");
console.log("Width:", circle.getWidth());
console.log("Height:", circle.getHeight());
console.log("Area:", circle.getArea());
