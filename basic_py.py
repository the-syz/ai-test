# Python基础语法测试

# 变量声明
name = "aiIDE"
version = "1.0.0"
is_testing = True

# 数据类型
number = 42
float_num = 3.14
string = "Hello, World!"
bool_val = True
list_val = [1, 2, 3, 4, 5]
tuple_val = (1, 2, 3, 4, 5)
dict_val = {
    "name": "Test",
    "value": 100,
    "is_active": True
}
set_val = {1, 2, 3, 4, 5}

# 函数定义
def add(a, b):
    """加法函数"""
    return a + b

# Lambda函数
multiply = lambda a, b: a * b

# 条件语句
if is_testing:
    print("Testing is enabled")
elif number > 50:
    print("Number is greater than 50")
else:
    print("Testing is disabled")

# 循环语句
for i in range(5):
    print(f"Iteration: {i}")

while number > 0:
    print(f"Number: {number}")
    number -= 1

# 列表推导式
squares = [x**2 for x in range(10)]
even_numbers = [x for x in range(10) if x % 2 == 0]

# 字典推导式
double_dict = {x: x*2 for x in range(5)}

# 函数装饰器
def my_decorator(func):
    def wrapper(*args, **kwargs):
        print("Before function call")
        result = func(*args, **kwargs)
        print("After function call")
        return result
    return wrapper

@my_decorator
def greet(name):
    return f"Hello, {name}!"

# 类定义
class Person:
    """Person类"""
    
    # 类变量
    species = "Homo sapiens"
    
    def __init__(self, name, age):
        """初始化方法"""
        self.name = name
        self.age = age
    
    def say_hello(self):
        """打招呼方法"""
        return f"Hello, my name is {self.name} and I'm {self.age} years old."
    
    @classmethod
    def get_species(cls):
        """类方法"""
        return cls.species
    
    @staticmethod
    def is_adult(age):
        """静态方法"""
        return age >= 18

# 继承
class Student(Person):
    """Student类，继承自Person"""
    
    def __init__(self, name, age, grade):
        """初始化方法"""
        super().__init__(name, age)
        self.grade = grade
    
    def study(self):
        """学习方法"""
        return f"{self.name} is studying."

# 实例化
person = Person("John", 30)
student = Student("Jane", 20, "A")

# 异常处理
try:
    result = 10 / 0
except ZeroDivisionError as e:
    print(f"Error: {e}")
except Exception as e:
    print(f"Unexpected error: {e}")
else:
    print(f"Result: {result}")
finally:
    print("Execution completed")

# 上下文管理器
with open("test.txt", "w") as f:
    f.write("Hello, World!")

# 生成器
def count_up_to(n):
    """生成器函数"""
    i = 0
    while i <= n:
        yield i
        i += 1

# 迭代生成器
for num in count_up_to(5):
    print(f"Generated: {num}")

# 异步编程
import asyncio

async def fetch_data():
    """异步获取数据"""
    print("Fetching data...")
    await asyncio.sleep(1)
    return {"success": True, "data": "Test data"}

async def main():
    """主异步函数"""
    result = await fetch_data()
    print(f"Result: {result}")

# 模块导入
# if __name__ == "__main__":
#     asyncio.run(main())
