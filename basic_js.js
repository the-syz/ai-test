// JavaScript基础语法测试

// 变量声明
let name = "aiIDE";
const version = "1.0.0";
var isTesting = true;

// 数据类型
let number = 42;
let float = 3.14;
let string = "Hello, World!";
let bool = true;
let array = [1, 2, 3, 4, 5];
let object = {
  name: "Test",
  value: 100,
  isActive: true
};
let nullValue = null;
let undefinedValue;

// 函数定义
function add(a, b) {
  return a + b;
}

const multiply = (a, b) => a * b;

// 条件语句
if (isTesting) {
  console.log("Testing is enabled");
} else {
  console.log("Testing is disabled");
}

// 循环语句
for (let i = 0; i < 5; i++) {
  console.log(`Iteration: ${i}`);
}

while (number > 0) {
  console.log(`Number: ${number}`);
  number--;
}

// 数组方法
array.forEach(item => console.log(item));
const doubled = array.map(item => item * 2);
const evenNumbers = array.filter(item => item % 2 === 0);
const sum = array.reduce((acc, item) => acc + item, 0);

// 对象方法
object.greet = function() {
  return `Hello, ${this.name}!`;
};

// 类定义
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  sayHello() {
    return `Hello, my name is ${this.name} and I'm ${this.age} years old.`;
  }
}

// 继承
class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  study() {
    return `${this.name} is studying.`;
  }
}

// 实例化
const person = new Person("John", 30);
const student = new Student("Jane", 20, "A");

// 异步函数
async function fetchData() {
  try {
    // 模拟异步操作
    const data = await new Promise(resolve => {
      setTimeout(() => resolve({ success: true, data: "Test data" }), 1000);
    });
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
}

// 模块导出
export { add, multiply, Person, Student, fetchData };
