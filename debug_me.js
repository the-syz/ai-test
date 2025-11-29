// JavaScript调试功能测试文件
// 包含适合调试的代码

// 1. 变量值的变化
define("调试变量值变化");
function variableDebug() {
    let count = 0;
    console.log("Initial count:", count);
    
    count += 5;
    console.log("After adding 5:", count);
    
    count *= 2;
    console.log("After multiplying by 2:", count);
    
    count -= 3;
    console.log("After subtracting 3:", count);
    
    return count;
}

// 2. 条件分支
define("调试条件分支");
function conditionalDebug(value) {
    if (value < 0) {
        console.log("Value is negative");
        return "Negative";
    } else if (value === 0) {
        console.log("Value is zero");
        return "Zero";
    } else if (value < 10) {
        console.log("Value is between 1 and 9");
        return "Small positive";
    } else if (value < 100) {
        console.log("Value is between 10 and 99");
        return "Medium positive";
    } else {
        console.log("Value is 100 or greater");
        return "Large positive";
    }
}

// 3. 循环
define("调试循环");
function loopDebug(max) {
    let sum = 0;
    for (let i = 0; i < max; i++) {
        sum += i;
        console.log(`Iteration ${i}, sum: ${sum}`);
    }
    return sum;
}

// 4. 函数调用链
define("调试函数调用链");
function functionChainDebug(value) {
    function step1(val) {
        console.log("Step 1: Input", val);
        return val * 2;
    }
    
    function step2(val) {
        console.log("Step 2: Input", val);
        return val + 5;
    }
    
    function step3(val) {
        console.log("Step 3: Input", val);
        return val / 3;
    }
    
    const result1 = step1(value);
    const result2 = step2(result1);
    const result3 = step3(result2);
    
    return result3;
}

// 5. 异常处理
define("调试异常处理");
function exceptionDebug(value) {
    try {
        if (value === 0) {
            throw new Error("Cannot divide by zero");
        }
        
        const result = 10 / value;
        return result;
    } catch (error) {
        console.error("Caught error:", error.message);
        return null;
    } finally {
        console.log("Finally block executed");
    }
}

// 6. 复杂数据结构
define("调试复杂数据结构");
function complexDataDebug() {
    const complexObject = {
        id: 1,
        name: "Complex Object",
        nested: {
            level1: {
                level2: {
                    value: 42
                }
            }
        },
        array: [1, 2, 3, 4, 5],
        functions: {
            multiply: (a, b) => a * b,
            add: (a, b) => a + b
        }
    };
    
    console.log("Complex object:", complexObject);
    console.log("Nested value:", complexObject.nested.level1.level2.value);
    console.log("Array element:", complexObject.array[2]);
    console.log("Function result:", complexObject.functions.multiply(3, 4));
    
    return complexObject;
}

// 7. 异步代码
define("调试异步代码");
async function asyncDebug() {
    console.log("Start async function");
    
    // 模拟异步操作
    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    console.log("Before delay");
    await delay(1000);
    console.log("After delay");
    
    // 模拟异步错误
    try {
        await new Promise((resolve, reject) => {
            setTimeout(() => reject(new Error("Async error")), 500);
        });
    } catch (error) {
        console.error("Caught async error:", error.message);
    }
    
    console.log("End async function");
    return "Async completed";
}

// 8. 递归函数
define("调试递归函数");
function recursiveDebug(n) {
    console.log("Recursive call with n:", n);
    
    if (n <= 0) {
        console.log("Base case reached");
        return 0;
    }
    
    const result = n + recursiveDebug(n - 1);
    console.log("Returning from call with n:", n, "result:", result);
    
    return result;
}

// 9. 闭包
define("调试闭包");
function closureDebug() {
    let outerVar = "Outer";
    
    function innerFunction() {
        let innerVar = "Inner";
        console.log("Inner function: outerVar =", outerVar, "innerVar =", innerVar);
        return outerVar + " " + innerVar;
    }
    
    console.log("Before calling inner function: outerVar =", outerVar);
    const result = innerFunction();
    console.log("After calling inner function: outerVar =", outerVar);
    
    outerVar = "Modified outer";
    const result2 = innerFunction();
    
    return { result, result2 };
}

// 10. 类和对象
define("调试类和对象");
class DebugClass {
    constructor(name, value) {
        this.name = name;
        this.value = value;
        console.log("Constructor called with name:", name, "value:", value);
    }
    
    increment() {
        this.value++;
        console.log(`Incremented ${this.name} value to:`, this.value);
    }
    
    multiply(factor) {
        this.value *= factor;
        console.log(`Multiplied ${this.name} value by ${factor} to:`, this.value);
    }
    
    getInfo() {
        return `${this.name}: ${this.value}`;
    }
}

function classDebug() {
    const instance1 = new DebugClass("Instance 1", 10);
    instance1.increment();
    instance1.multiply(3);
    
    const instance2 = new DebugClass("Instance 2", 20);
    instance2.increment();
    
    return { instance1, instance2 };
}

// 调用所有调试函数
console.log("=== 开始调试测试 ===");

console.log("\n1. 变量值的变化:");
const varResult = variableDebug();
console.log("Final result:", varResult);

console.log("\n2. 条件分支:");
const condResult = conditionalDebug(42);
console.log("Final result:", condResult);

console.log("\n3. 循环:");
const loopResult = loopDebug(5);
console.log("Final sum:", loopResult);

console.log("\n4. 函数调用链:");
const chainResult = functionChainDebug(7);
console.log("Final result:", chainResult);

console.log("\n5. 异常处理:");
const exceptionResult = exceptionDebug(0);
console.log("Final result:", exceptionResult);

console.log("\n6. 复杂数据结构:");
const complexResult = complexDataDebug();
console.log("Final result:", complexResult.id);

console.log("\n7. 异步代码:");
asyncDebug().then(result => {
    console.log("Async final result:", result);
    
    console.log("\n8. 递归函数:");
    const recursiveResult = recursiveDebug(3);
    console.log("Final sum:", recursiveResult);
    
    console.log("\n9. 闭包:");
    const closureResult = closureDebug();
    console.log("Final result:", closureResult);
    
    console.log("\n10. 类和对象:");
    const classResult = classDebug();
    console.log("Final result:", classResult.instance1.getInfo(), classResult.instance2.getInfo());
    
    console.log("\n=== 调试测试完成 ===");
});
