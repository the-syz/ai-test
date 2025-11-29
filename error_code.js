// JavaScript错误检测测试文件
// 包含各种常见的语法错误和逻辑错误

// 1. 语法错误
// 缺少分号
let x = 10
let y = 20

// 未闭合括号
function add(a, b {
    return a + b;
}

// 未闭合字符串
let message = "Hello, World;

// 错误的变量声明
const 123abc = "invalid";

// 缺少函数参数
function multiply(a, b {
    return a * b;
}

// 2. 逻辑错误
// 无限循环
function infiniteLoop() {
    for (let i = 0; i < 10; i--)
        console.log(i);
}

// 除以零
function divideByZero() {
    let result = 10 / 0;
    return result;
}

// 变量作用域错误
function scopeError() {
    if (true) {
        let localVar = "local";
    }
    console.log(localVar); // 变量在外部作用域不可见
}

// 类型错误
function typeError() {
    let num = "10";
    return num + 5; // 字符串和数字相加
}

// 未定义变量
function undefinedVar() {
    return undefinedVariable + 10; // 变量未定义
}

// 3. 常见错误模式
// 未使用的变量
function unusedVariable() {
    let unused = "This variable is never used";
    return 42;
}

// 重复声明
let duplicateVar = 10;
let duplicateVar = 20; // 重复声明

// 错误的比较
function wrongComparison() {
    let x = 10;
    if (x = 20) {
        console.log("This will always execute");
    }
}

// 回调地狱
function callbackHell() {
    setTimeout(() => {
        console.log("First");
        setTimeout(() => {
            console.log("Second");
            setTimeout(() => {
                console.log("Third");
                setTimeout(() => {
                    console.log("Fourth");
                }, 1000);
            }, 1000);
        }, 1000);
    }, 1000);
}

// 4. 异步错误
async function asyncError() {
    fetch('https://api.example.com/data')
        .then(response => response.json())
        .then(data => {
            console.log(data.nonExistentProperty); // 访问不存在的属性
        });
}

// 缺少await
async function missingAwait() {
    const response = fetch('https://api.example.com/data'); // 缺少await
    const data = response.json(); // 会失败，因为response不是Promise的结果
    return data;
}

// 5. 数组错误
function arrayError() {
    let arr = [1, 2, 3];
    return arr[10]; // 访问超出数组范围的索引
}

// 6. 对象错误
function objectError() {
    let obj = { name: "Test" };
    return obj.age; // 访问不存在的属性
}

// 7. 正则表达式错误
function regexError() {
    let regex = /[a-z/; // 未闭合的正则表达式
    return regex.test("test");
}

// 8. 类错误
class TestClass {
    constructor(name) {
        this.name = name;
    }
    
    // 缺少方法名
    () {
        return "This is a method";
    }
}

// 9. 模块错误
import { nonExistentExport } from './nonExistentModule.js'; // 导入不存在的模块

export const existingExport = "test";

// 10. 其他错误
function otherErrors() {
    // 未处理的Promise拒绝
    Promise.reject("This promise is rejected");
    
    // 错误的this上下文
    const obj = {
        name: "Test",
        greet: function() {
            setTimeout(function() {
                console.log(this.name); // this指向错误
            }, 1000);
        }
    };
    
    obj.greet();
}

// 调用有错误的函数
add(10, 20);
infiniteLoop();
divideByZero();
scopeError();
typeError();
undefinedVar();
unusedVariable();
wrongComparison();
callbackHell();
asyncError();
missingAwait();
arrayError();
objectError();
regexError();
otherErrors();
