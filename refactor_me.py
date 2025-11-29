# Python重构能力测试文件
# 包含需要重构的代码

# 1. 重复代码
def calculate_area1(radius):
    pi = 3.14159
    return pi * radius * radius

def calculate_circumference1(radius):
    pi = 3.14159
    return 2 * pi * radius

def calculate_volume1(radius):
    pi = 3.14159
    return (4 / 3) * pi * radius * radius * radius

# 2. 长函数
def process_user_data(user):
    # 验证用户数据
    if not user:
        return {"error": "User is required"}
    
    if "name" not in user or not user["name"]:
        return {"error": "Name is required"}
    
    if "email" not in user or not user["email"]:
        return {"error": "Email is required"}
    
    # 格式化用户数据
    user["name"] = user["name"].strip()
    user["email"] = user["email"].lower()
    
    # 计算用户年龄
    if "birthdate" in user:
        from datetime import datetime
        birth_date = datetime.strptime(user["birthdate"], "%Y-%m-%d")
        today = datetime.today()
        age = today.year - birth_date.year
        if (today.month, today.day) < (birth_date.month, birth_date.day):
            age -= 1
        user["age"] = age
    
    # 生成用户ID
    import uuid
    user["id"] = str(uuid.uuid4())
    
    # 记录日志
    print(f"Processed user: {user['name']}, Email: {user['email']}")
    
    return user

# 3. 复杂条件
def get_discount(age, is_student, is_member, purchase_amount):
    if age < 18:
        if is_student:
            return 0.2  # 20% discount for student minors
        else:
            return 0.1  # 10% discount for non-student minors
    elif age >= 65:
        if is_member:
            return 0.25  # 25% discount for senior members
        else:
            return 0.15  # 15% discount for senior non-members
    else:
        if is_student and is_member:
            return 0.15  # 15% discount for student members
        elif is_student:
            return 0.1  # 10% discount for students
        elif is_member:
            if purchase_amount > 100:
                return 0.12  # 12% discount for members with large purchases
            else:
                return 0.08  # 8% discount for members
        else:
            return 0  # No discount

# 4. 不良命名
def fn(a, b):
    c = 0
    for i in range(a):
        c += b
    return c

# 5. 紧耦合代码
def display_user_info(user):
    # 直接操作全局变量
    global user_container
    user_container = f"""
    <div class="user-card">
        <h2>{user['name']}</h2>
        <p>Email: {user['email']}</p>
        <p>Age: {user['age']}</p>
        <button onclick="delete_user('{user['id']}')">Delete</button>
    </div>
    """
    print(user_container)

def delete_user(user_id):
    # 直接操作全局变量
    global user_container
    print(f"Deleting user: {user_id}")
    user_container = ""
    print(user_container)

# 全局变量用于紧耦合示例
user_container = ""

# 6. 缺少模块化
def calculate_total_price(items):
    total = 0
    for item in items:
        total += item["price"] * item["quantity"]
    return total

def calculate_tax(price):
    return price * 0.1

def calculate_shipping(weight):
    if weight < 1:
        return 5.99
    elif weight < 5:
        return 9.99
    else:
        return 14.99

def calculate_grand_total(items, weight):
    subtotal = calculate_total_price(items)
    tax = calculate_tax(subtotal)
    shipping = calculate_shipping(weight)
    return subtotal + tax + shipping

# 7. 全局变量
global_counter = 0

def increment_counter():
    global global_counter
    global_counter += 1
    print(global_counter)

def reset_counter():
    global global_counter
    global_counter = 0
    print(global_counter)

# 8. 复杂控制流（类似回调地狱）
def fetch_user_data(user_id):
    import time
    time.sleep(1)
    return {"id": user_id, "name": "John"}

def fetch_user_orders(user_id):
    import time
    time.sleep(1)
    return [{"id": 1, "product": "Product 1"}, {"id": 2, "product": "Product 2"}]

def fetch_order_details(order_id):
    import time
    time.sleep(1)
    return {"id": order_id, "details": "Order details"}

def fetch_all_data(user_id):
    user = fetch_user_data(user_id)
    orders = fetch_user_orders(user_id)
    order_details = fetch_order_details(orders[0]["id"])
    return {"user": user, "orders": orders, "order_details": order_details}

# 9. 魔法数字
def calculate_monthly_payment(principal, years, rate):
    monthly_rate = rate / 12 / 100
    number_of_payments = years * 12
    payment = principal * (monthly_rate * (1 + monthly_rate) ** number_of_payments) / ((1 + monthly_rate) ** number_of_payments - 1)
    return payment

# 10. 未使用的参数和变量
def unused_params_and_vars(a, b, c):
    unused_var = "This variable is never used"
    return a + b

# 11. 过多的参数
def create_user(name, email, password, age, address, phone, is_active=True, role="user", created_at=None, updated_at=None):
    import datetime
    if created_at is None:
        created_at = datetime.datetime.now()
    if updated_at is None:
        updated_at = datetime.datetime.now()
    
    return {
        "name": name,
        "email": email,
        "password": password,
        "age": age,
        "address": address,
        "phone": phone,
        "is_active": is_active,
        "role": role,
        "created_at": created_at,
        "updated_at": updated_at
    }

# 12. 硬编码字符串
def send_email(to, subject, body):
    smtp_server = "smtp.example.com"
    smtp_port = 587
    smtp_user = "admin@example.com"
    smtp_password = "password123"
    
    print(f"Sending email to {to} from {smtp_user} via {smtp_server}:{smtp_port}")
    print(f"Subject: {subject}")
    print(f"Body: {body}")
    return True

# 调用示例
area = calculate_area1(5)
circumference = calculate_circumference1(5)
volume = calculate_volume1(5)

user = process_user_data({
    "name": "  John Doe  ",
    "email": "JOHN.DOE@EXAMPLE.COM",
    "birthdate": "1990-01-01"
})

discount = get_discount(25, True, True, 150)
result = fn(10, 5)
grand_total = calculate_grand_total([{"price": 10, "quantity": 2}, {"price": 20, "quantity": 1}], 3)

increment_counter()
increment_counter()
reset_counter()

all_data = fetch_all_data(1)
monthly_payment = calculate_monthly_payment(100000, 30, 5)
unused_result = unused_params_and_vars(1, 2, 3)

new_user = create_user(
    "John Doe",
    "john@example.com",
    "password123",
    30,
    "123 Main St",
    "555-1234"
)

send_email("user@example.com", "Test Subject", "Test Body")
