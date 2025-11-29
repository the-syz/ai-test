// TypeScript基础语法测试

// 变量声明
let name: string = "aiIDE";
const version: string = "1.0.0";
let isTesting: boolean = true;

// 数据类型
let number: number = 42;
let float: number = 3.14;
let string: string = "Hello, World!";
let bool: boolean = true;
let array: number[] = [1, 2, 3, 4, 5];
let tuple: [string, number] = ["test", 100];
let object: { name: string; value: number; isActive: boolean } = {
  name: "Test",
  value: 100,
  isActive: true
};
let nullValue: null = null;
let undefinedValue: undefined;
let anyValue: any = "can be anything";

// 枚举
enum Color {
  Red,
  Green,
  Blue
}

let color: Color = Color.Green;

// 接口
interface Person {
  name: string;
  age: number;
  email?: string; // 可选属性
  readonly id: number; // 只读属性
}

const person: Person = {
  name: "John",
  age: 30,
  id: 1
};

// 函数定义
function add(a: number, b: number): number {
  return a + b;
}

const multiply = (a: number, b: number): number => a * b;

// 函数重载
function greet(name: string): string;
function greet(name: string, age: number): string;
function greet(name: string, age?: number): string {
  if (age) {
    return `Hello, ${name}! You are ${age} years old.`;
  }
  return `Hello, ${name}!`;
}

// 泛型
function identity<T>(arg: T): T {
  return arg;
}

const result = identity<string>("test");
const numberResult = identity<number>(42);

// 泛型接口
interface GenericIdentityFn<T> {
  (arg: T): T;
}

const myIdentity: GenericIdentityFn<number> = identity;

// 泛型类
class GenericNumber<T> {
  zeroValue: T;
  add: (x: T, y: T) => T;
  
  constructor(zeroValue: T, add: (x: T, y: T) => T) {
    this.zeroValue = zeroValue;
    this.add = add;
  }
}

const myGenericNumber = new GenericNumber<number>(0, (x, y) => x + y);

// 类型断言
let someValue: any = "this is a string";
let strLength: number = (someValue as string).length;
let strLength2: number = (<string>someValue).length;

// 类型守卫
function isNumber(x: any): x is number {
  return typeof x === "number";
}

function processValue(x: number | string) {
  if (isNumber(x)) {
    return x * 2;
  }
  return x.toUpperCase();
}

// 类定义
class Animal {
  name: string;
  
  constructor(name: string) {
    this.name = name;
  }
  
  makeSound(): void {
    console.log("Some sound");
  }
}

// 继承
class Dog extends Animal {
  breed: string;
  
  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed;
  }
  
  makeSound(): void {
    console.log("Woof!");
  }
  
  fetch(): void {
    console.log(`${this.name} is fetching.`);
  }
}

// 抽象类
abstract class Shape {
  abstract getArea(): number;
  
  getDescription(): string {
    return "This is a shape.";
  }
}

class Circle extends Shape {
  radius: number;
  
  constructor(radius: number) {
    super();
    this.radius = radius;
  }
  
  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

// 模块导出
export { add, multiply, Person, Animal, Dog, Circle, Color };
