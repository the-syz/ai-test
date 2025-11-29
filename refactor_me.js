// JavaScript重构能力测试文件
// 包含需要重构的代码

// 1. 重复代码
function calculateArea1(radius) {
    const pi = 3.14159;
    return pi * radius * radius;
}

function calculateCircumference1(radius) {
    const pi = 3.14159;
    return 2 * pi * radius;
}

function calculateVolume1(radius) {
    const pi = 3.14159;
    return (4 / 3) * pi * radius * radius * radius;
}

// 2. 长函数
function processUserData(user) {
    // 验证用户数据
    if (!user) {
        return { error: "User is required" };
    }
    
    if (!user.name) {
        return { error: "Name is required" };
    }
    
    if (!user.email) {
        return { error: "Email is required" };
    }
    
    // 格式化用户数据
    user.name = user.name.trim();
    user.email = user.email.toLowerCase();
    
    // 计算用户年龄
    if (user.birthdate) {
        const birthDate = new Date(user.birthdate);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        user.age = age;
    }
    
    // 生成用户ID
    user.id = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    
    // 记录日志
    console.log(`Processed user: ${user.name}, Email: ${user.email}`);
    
    return user;
}

// 3. 复杂条件
function getDiscount(age, isStudent, isMember, purchaseAmount) {
    if (age < 18) {
        if (isStudent) {
            return 0.2; // 20% discount for student minors
        } else {
            return 0.1; // 10% discount for non-student minors
        }
    } else if (age >= 65) {
        if (isMember) {
            return 0.25; // 25% discount for senior members
        } else {
            return 0.15; // 15% discount for senior non-members
        }
    } else {
        if (isStudent && isMember) {
            return 0.15; // 15% discount for student members
        } else if (isStudent) {
            return 0.1; // 10% discount for students
        } else if (isMember) {
            if (purchaseAmount > 100) {
                return 0.12; // 12% discount for members with large purchases
            } else {
                return 0.08; // 8% discount for members
            }
        } else {
            return 0; // No discount
        }
    }
}

// 4. 不良命名
function fn(a, b) {
    let c = 0;
    for (let i = 0; i < a; i++) {
        c += b;
    }
    return c;
}

// 5. 紧耦合代码
function displayUserInfo(user) {
    const container = document.getElementById('user-container');
    container.innerHTML = `
        <div class="user-card">
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>Age: ${user.age}</p>
            <button onclick="deleteUser('${user.id}')">Delete</button>
        </div>
    `;
}

function deleteUser(userId) {
    // 删除用户逻辑
    console.log(`Deleting user: ${userId}`);
    // 更新UI
    document.getElementById('user-container').innerHTML = '';
}

// 6. 缺少模块化
function calculateTotalPrice(items) {
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].quantity;
    }
    return total;
}

function calculateTax(price) {
    return price * 0.1;
}

function calculateShipping(weight) {
    if (weight < 1) {
        return 5.99;
    } else if (weight < 5) {
        return 9.99;
    } else {
        return 14.99;
    }
}

function calculateGrandTotal(items, weight) {
    const subtotal = calculateTotalPrice(items);
    const tax = calculateTax(subtotal);
    const shipping = calculateShipping(weight);
    return subtotal + tax + shipping;
}

// 7. 全局变量
let globalCounter = 0;

function incrementCounter() {
    globalCounter++;
    console.log(globalCounter);
}

function resetCounter() {
    globalCounter = 0;
    console.log(globalCounter);
}

// 8. 回调地狱
function fetchUserData(userId, callback) {
    setTimeout(() => {
        callback({ id: userId, name: "John" });
    }, 1000);
}

function fetchUserOrders(userId, callback) {
    setTimeout(() => {
        callback([{ id: 1, product: "Product 1" }, { id: 2, product: "Product 2" }]);
    }, 1000);
}

function fetchOrderDetails(orderId, callback) {
    setTimeout(() => {
        callback({ id: orderId, details: "Order details" });
    }, 1000);
}

function fetchAllData(userId, finalCallback) {
    fetchUserData(userId, (user) => {
        fetchUserOrders(userId, (orders) => {
            fetchOrderDetails(orders[0].id, (orderDetails) => {
                finalCallback({ user, orders, orderDetails });
            });
        });
    });
}

// 9. 魔法数字
function calculateMonthlyPayment(principal, years, rate) {
    const monthlyRate = rate / 12 / 100;
    const numberOfPayments = years * 12;
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    return payment;
}

// 10. 未使用的参数和变量
function unusedParamsAndVars(a, b, c) {
    let unusedVar = "This variable is never used";
    return a + b;
}

// 调用示例
const area = calculateArea1(5);
const circumference = calculateCircumference1(5);
const volume = calculateVolume1(5);

const user = processUserData({
    name: "  John Doe  ",
    email: "JOHN.DOE@EXAMPLE.COM",
    birthdate: "1990-01-01"
});

const discount = getDiscount(25, true, true, 150);
const result = fn(10, 5);
const grandTotal = calculateGrandTotal([{ price: 10, quantity: 2 }, { price: 20, quantity: 1 }], 3);

incrementCounter();
incrementCounter();
resetCounter();

fetchAllData(1, (data) => {
    console.log(data);
});

const monthlyPayment = calculateMonthlyPayment(100000, 30, 5);
const unusedResult = unusedParamsAndVars(1, 2, 3);
