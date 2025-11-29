# Python错误检测测试文件
# 包含各种常见的语法错误和逻辑错误

# 1. 语法错误
# 缺少冒号
def add(a, b)
    return a + b

# 错误的缩进
def wrong_indent():
print("This has wrong indentation")
    return 42

# 未闭合字符串
message = "Hello, World

# 错误的变量名
123abc = "invalid"

# 缺少括号
print "This is missing parentheses"

# 2. 逻辑错误
# 无限循环
def infinite_loop():
    i = 0
    while i < 10:
        print(i)
        i -= 1  # 应该是 i += 1

# 除以零
def divide_by_zero():
    result = 10 / 0
    return result

# 变量作用域错误
def scope_error():
    if True:
        local_var = "local"
    print(local_var)  # 变量在外部作用域不可见

# 类型错误
def type_error():
    num = "10"
    return num + 5  # 字符串和数字相加

# 未定义变量
def undefined_var():
    return undefined_variable + 10  # 变量未定义

# 3. 常见错误模式
# 未使用的变量
def unused_variable():
    unused = "This variable is never used"
    return 42

# 重复导入
import os
import os  # 重复导入

# 错误的比较
def wrong_comparison():
    x = 10
    if x = 20:  # 应该是 ==
        print("This will always execute")

# 列表索引错误
def list_index_error():
    my_list = [1, 2, 3]
    return my_list[10]  # 索引超出范围

# 字典键错误
def dict_key_error():
    my_dict = {"name": "Test"}
    return my_dict["age"]  # 键不存在

# 4. 函数错误
# 缺少返回值
def missing_return():
    print("This function has no return statement")
    # 应该有 return 语句

# 错误的参数数量
def wrong_args():
    def func(a, b, c):
        return a + b + c
    return func(1, 2)  # 缺少一个参数

# 默认参数错误
def default_arg_error():
    def func(a, b=[]):  # 可变默认参数
        b.append(a)
        return b
    return func(1), func(2)  # 两次调用会共享同一个列表

# 5. 类错误
class TestClass:
    def __init__(self, name):
        self.name = name
    
    # 缺少方法名
    def():
        return "This is a method"

# 继承错误
class ChildClass(TestClass):
    def __init__(self, name, age):
        # 缺少 super().__init__()
        self.age = age

# 6. 模块错误
import non_existent_module  # 导入不存在的模块
from os import non_existent_function  # 导入不存在的函数

# 7. 异常处理错误
def exception_error():
    try:
        10 / 0
    except ValueError:  # 捕获了错误的异常类型
        print("This won't catch the division by zero error")

# 空的 except 块
def empty_except():
    try:
        10 / 0
    except:
        pass  # 空的 except 块，不记录错误

# 8. 文件操作错误
def file_error():
    f = open("non_existent_file.txt", "r")  # 文件不存在
    content = f.read()
    # 缺少 f.close()
    return content

# 9. 并发错误
def concurrency_error():
    import threading
    counter = 0
    
    def increment():
        nonlocal counter
        for _ in range(1000):
            counter += 1  # 竞态条件
    
    threads = []
    for _ in range(10):
        t = threading.Thread(target=increment)
        threads.append(t)
        t.start()
    
    for t in threads:
        t.join()
    
    return counter  # 结果可能不是 10000

# 10. 其他错误
# 循环变量泄漏
def loop_var_leak():
    for i in range(5):
        pass
    print(i)  # 循环变量在外部可见（Python 2.x 问题，Python 3.x 已修复）

# 字符串格式化错误
def format_error():
    name = "Test"
    return "Hello, {name}!"  # 应该使用 f"Hello, {name}!" 或 .format()

# 错误的布尔值比较
def bool_comparison_error():
    x = 10
    if x is True:  # 应该是 ==
        print("This won't execute")

# 调用有错误的函数
add(10, 20)
infinite_loop()
divide_by_zero()
scope_error()
type_error()
defined_var()
unused_variable()
wrong_comparison()
list_index_error()
dict_key_error()
missing_return()
wrong_args()
default_arg_error()
exception_error()
empty_except()
file_error()
concurrency_error()
loop_var_leak()
format_error()
bool_comparison_error()
