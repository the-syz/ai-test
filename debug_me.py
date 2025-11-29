# Python调试功能测试文件
# 包含适合调试的代码

# 1. 变量值的变化
def variable_debug():
    """调试变量值的变化"""
    count = 0
    print(f"Initial count: {count}")
    
    count += 5
    print(f"After adding 5: {count}")
    
    count *= 2
    print(f"After multiplying by 2: {count}")
    
    count -= 3
    print(f"After subtracting 3: {count}")
    
    return count

# 2. 条件分支
def conditional_debug(value):
    """调试条件分支"""
    if value < 0:
        print("Value is negative")
        return "Negative"
    elif value == 0:
        print("Value is zero")
        return "Zero"
    elif value < 10:
        print("Value is between 1 and 9")
        return "Small positive"
    elif value < 100:
        print("Value is between 10 and 99")
        return "Medium positive"
    else:
        print("Value is 100 or greater")
        return "Large positive"

# 3. 循环
def loop_debug(max_value):
    """调试循环"""
    sum_result = 0
    for i in range(max_value):
        sum_result += i
        print(f"Iteration {i}, sum: {sum_result}")
    return sum_result

# 4. 函数调用链
def function_chain_debug(value):
    """调试函数调用链"""
    def step1(val):
        print(f"Step 1: Input {val}")
        return val * 2
    
    def step2(val):
        print(f"Step 2: Input {val}")
        return val + 5
    
    def step3(val):
        print(f"Step 3: Input {val}")
        return val / 3
    
    result1 = step1(value)
    result2 = step2(result1)
    result3 = step3(result2)
    
    return result3

# 5. 异常处理
def exception_debug(value):
    """调试异常处理"""
    try:
        if value == 0:
            raise ValueError("Cannot divide by zero")
        
        result = 10 / value
        return result
    except ValueError as e:
        print(f"Caught ValueError: {e}")
        return None
    except Exception as e:
        print(f"Caught unexpected error: {e}")
        return None
    finally:
        print("Finally block executed")

# 6. 复杂数据结构
def complex_data_debug():
    """调试复杂数据结构"""
    complex_dict = {
        "id": 1,
        "name": "Complex Object",
        "nested": {
            "level1": {
                "level2": {
                    "value": 42
                }
            }
        },
        "array": [1, 2, 3, 4, 5],
        "functions": {
            "multiply": lambda a, b: a * b,
            "add": lambda a, b: a + b
        }
    }
    
    print(f"Complex dict: {complex_dict}")
    print(f"Nested value: {complex_dict['nested']['level1']['level2']['value']}")
    print(f"Array element: {complex_dict['array'][2]}")
    print(f"Function result: {complex_dict['functions']['multiply'](3, 4)}")
    
    return complex_dict

# 7. 异步代码
import asyncio

async def async_debug():
    """调试异步代码"""
    print("Start async function")
    
    # 模拟异步操作
    async def delay(ms):
        await asyncio.sleep(ms / 1000)
    
    print("Before delay")
    await delay(1000)
    print("After delay")
    
    # 模拟异步错误
    try:
        await asyncio.sleep(0.5)
        raise ValueError("Async error")
    except ValueError as e:
        print(f"Caught async error: {e}")
    
    print("End async function")
    return "Async completed"

# 8. 递归函数
def recursive_debug(n):
    """调试递归函数"""
    print(f"Recursive call with n: {n}")
    
    if n <= 0:
        print("Base case reached")
        return 0
    
    result = n + recursive_debug(n - 1)
    print(f"Returning from call with n: {n}, result: {result}")
    
    return result

# 9. 闭包
def closure_debug():
    """调试闭包"""
    outer_var = "Outer"
    
    def inner_function():
        inner_var = "Inner"
        print(f"Inner function: outer_var = {outer_var}, inner_var = {inner_var}")
        return f"{outer_var} {inner_var}"
    
    print(f"Before calling inner function: outer_var = {outer_var}")
    result = inner_function()
    print(f"After calling inner function: outer_var = {outer_var}")
    
    outer_var = "Modified outer"
    result2 = inner_function()
    
    return {"result": result, "result2": result2}

# 10. 类和对象
class DebugClass:
    """用于调试的类"""
    
    def __init__(self, name, value):
        self.name = name
        self.value = value
        print(f"Constructor called with name: {name}, value: {value}")
    
    def increment(self):
        self.value += 1
        print(f"Incremented {self.name} value to: {self.value}")
    
    def multiply(self, factor):
        self.value *= factor
        print(f"Multiplied {self.name} value by {factor} to: {self.value}")
    
    def get_info(self):
        return f"{self.name}: {self.value}"

def class_debug():
    """调试类和对象"""
    instance1 = DebugClass("Instance 1", 10)
    instance1.increment()
    instance1.multiply(3)
    
    instance2 = DebugClass("Instance 2", 20)
    instance2.increment()
    
    return {"instance1": instance1, "instance2": instance2}

# 11. 生成器
def generator_debug():
    """调试生成器"""
    print("Start generator")
    
    def count_up_to(max_value):
        for i in range(max_value):
            print(f"Generator yielding: {i}")
            yield i
    
    gen = count_up_to(5)
    
    print("First next() call")
    print(f"Result: {next(gen)}")
    
    print("Second next() call")
    print(f"Result: {next(gen)}")
    
    print("Loop through remaining values")
    for val in gen:
        print(f"Loop got: {val}")
    
    print("End generator")
    return "Generator completed"

# 调用所有调试函数
if __name__ == "__main__":
    print("=== 开始调试测试 ===")
    
    print("\n1. 变量值的变化:")
    var_result = variable_debug()
    print(f"Final result: {var_result}")
    
    print("\n2. 条件分支:")
    cond_result = conditional_debug(42)
    print(f"Final result: {cond_result}")
    
    print("\n3. 循环:")
    loop_result = loop_debug(5)
    print(f"Final sum: {loop_result}")
    
    print("\n4. 函数调用链:")
    chain_result = function_chain_debug(7)
    print(f"Final result: {chain_result}")
    
    print("\n5. 异常处理:")
    exception_result = exception_debug(0)
    print(f"Final result: {exception_result}")
    
    print("\n6. 复杂数据结构:")
    complex_result = complex_data_debug()
    print(f"Final result: {complex_result['id']}")
    
    print("\n7. 异步代码:")
    asyncio.run(async_debug())
    
    print("\n8. 递归函数:")
    recursive_result = recursive_debug(3)
    print(f"Final sum: {recursive_result}")
    
    print("\n9. 闭包:")
    closure_result = closure_debug()
    print(f"Final result: {closure_result}")
    
    print("\n10. 类和对象:")
    class_result = class_debug()
    print(f"Final result: {class_result['instance1'].get_info()}, {class_result['instance2'].get_info()}")
    
    print("\n11. 生成器:")
    generator_result = generator_debug()
    print(f"Final result: {generator_result}")
    
    print("\n=== 调试测试完成 ===")
