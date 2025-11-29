// C++基础语法测试

#include <iostream>
#include <string>
#include <vector>
#include <map>
#include <exception>

// 命名空间
using namespace std;

// 常量定义
const string NAME = "aiIDE";
const string VERSION = "1.0.0";
const bool IS_TESTING = true;

// 函数声明
int add(int a, int b);
void greet(const string& name);

// 类定义
class Person {
private:
    string name;
    int age;
    const int id;

public:
    // 构造函数
    Person(string name, int age, int id) : name(name), age(age), id(id) {
    }

    // 析构函数
    ~Person() {
        // 清理资源
    }

    // 成员函数
    string sayHello() const {
        return "Hello, my name is " + name + " and I'm " + to_string(age) + " years old.";
    }

    // 静态成员函数
    static string getSpecies() {
        return "Homo sapiens";
    }

    // Getter方法
    string getName() const {
        return name;
    }

    int getAge() const {
        return age;
    }

    int getId() const {
        return id;
    }

    // Setter方法
    void setName(const string& newName) {
        name = newName;
    }

    void setAge(int newAge) {
        if (newAge > 0) {
            age = newAge;
        }
    }
};

// 继承
class Student : public Person {
private:
    string grade;

public:
    Student(string name, int age, int id, string grade) : Person(name, age, id), grade(grade) {
    }

    string study() const {
        return getName() + " is studying.";
    }

    string getGrade() const {
        return grade;
    }

    void setGrade(const string& newGrade) {
        grade = newGrade;
    }
};

// 抽象类
class Animal {
protected:
    string name;

public:
    Animal(string name) : name(name) {
    }

    // 纯虚函数
    virtual void makeSound() const = 0;

    virtual ~Animal() {
    }

    string getName() const {
        return name;
    }
};

// 具体类
class Dog : public Animal {
public:
    Dog(string name) : Animal(name) {
    }

    void makeSound() const override {
        cout << name << " says Woof!" << endl;
    }
};

class Cat : public Animal {
public:
    Cat(string name) : Animal(name) {
    }

    void makeSound() const override {
        cout << name << " says Meow!" << endl;
    }
};

// 函数定义
int add(int a, int b) {
    return a + b;
}

void greet(const string& name) {
    cout << "Hello, " << name << "!" << endl;
}

// 模板函数
template <typename T>
T identity(T arg) {
    return arg;
}

// 主函数
int main() {
    cout << "Hello, World!" << endl;

    // 变量声明
    int number = 42;
    double floatNum = 3.14;
    string str = "Hello, C++!";
    bool flag = true;

    // 数组
    int array[] = {1, 2, 3, 4, 5};
    int arraySize = sizeof(array) / sizeof(array[0]);

    // 向量
    vector<int> vec = {1, 2, 3, 4, 5};
    vec.push_back(6);

    // 映射
    map<string, int> scores;
    scores["John"] = 90;
    scores["Jane"] = 95;
    scores["Bob"] = 85;

    // 条件语句
    if (IS_TESTING) {
        cout << "Testing is enabled" << endl;
    } else if (number > 50) {
        cout << "Number is greater than 50" << endl;
    } else {
        cout << "Testing is disabled" << endl;
    }

    // 循环语句
    for (int i = 0; i < 5; i++) {
        cout << "Iteration: " << i << endl;
    }

    while (number > 0) {
        cout << "Number: " << number << endl;
        number--;
    }

    // 范围for循环
    for (int num : vec) {
        cout << "Vector element: " << num << endl;
    }

    // 函数调用
    int sum = add(10, 20);
    cout << "Sum: " << sum << endl;

    greet(NAME);

    // 模板函数调用
    int result1 = identity<int>(42);
    string result2 = identity<string>("test");
    cout << "Template result 1: " << result1 << endl;
    cout << "Template result 2: " << result2 << endl;

    // 对象创建
    Person person("John", 30, 1);
    cout << person.sayHello() << endl;

    // 继承
    Student student("Jane", 20, 2, "A");
    cout << student.sayHello() << endl;
    cout << student.study() << endl;

    // 多态
    Animal* dog = new Dog("Buddy");
    Animal* cat = new Cat("Whiskers");
    dog->makeSound();
    cat->makeSound();

    // 异常处理
    try {
        int result = 10 / 0;
    } catch (const exception& e) {
        cout << "Error: " << e.what() << endl;
    } catch (...) {
        cout << "Unexpected error" << endl;
    }

    // 清理资源
    delete dog;
    delete cat;

    return 0;
}
