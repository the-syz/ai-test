// Java基础语法测试

public class BasicJava {
    
    // 常量定义
    public static final String NAME = "aiIDE";
    public static final String VERSION = "1.0.0";
    public static final boolean IS_TESTING = true;
    
    // 主方法
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        
        // 变量声明
        int number = 42;
        double floatNum = 3.14;
        String string = "Hello, Java!";
        boolean bool = true;
        
        // 数组
        int[] array = {1, 2, 3, 4, 5};
        String[] names = new String[3];
        names[0] = "John";
        names[1] = "Jane";
        names[2] = "Bob";
        
        // 条件语句
        if (IS_TESTING) {
            System.out.println("Testing is enabled");
        } else if (number > 50) {
            System.out.println("Number is greater than 50");
        } else {
            System.out.println("Testing is disabled");
        }
        
        // 循环语句
        for (int i = 0; i < 5; i++) {
            System.out.println("Iteration: " + i);
        }
        
        while (number > 0) {
            System.out.println("Number: " + number);
            number--;
        }
        
        // 增强for循环
        for (int num : array) {
            System.out.println("Array element: " + num);
        }
        
        // 方法调用
        int sum = add(10, 20);
        System.out.println("Sum: " + sum);
        
        // 对象创建
        Person person = new Person("John", 30);
        System.out.println(person.sayHello());
        
        // 继承
        Student student = new Student("Jane", 20, "A");
        System.out.println(student.sayHello());
        System.out.println(student.study());
        
        // 多态
        Animal dog = new Dog("Buddy");
        dog.makeSound();
        
        // 异常处理
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("Unexpected error: " + e.getMessage());
        } finally {
            System.out.println("Execution completed");
        }
    }
    
    // 静态方法
    public static int add(int a, int b) {
        return a + b;
    }
}

// 类定义
class Person {
    // 成员变量
    private String name;
    private int age;
    
    // 构造方法
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // getter和setter方法
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public int getAge() {
        return age;
    }
    
    public void setAge(int age) {
        this.age = age;
    }
    
    // 实例方法
    public String sayHello() {
        return "Hello, my name is " + name + " and I'm " + age + " years old.";
    }
}

// 继承
class Student extends Person {
    private String grade;
    
    public Student(String name, int age, String grade) {
        super(name, age);
        this.grade = grade;
    }
    
    public String getGrade() {
        return grade;
    }
    
    public void setGrade(String grade) {
        this.grade = grade;
    }
    
    public String study() {
        return getName() + " is studying.";
    }
}

// 抽象类
abstract class Animal {
    protected String name;
    
    public Animal(String name) {
        this.name = name;
    }
    
    // 抽象方法
    public abstract void makeSound();
    
    public String getName() {
        return name;
    }
}

// 具体类
class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }
    
    @Override
    public void makeSound() {
        System.out.println(name + " says Woof!");
    }
}

class Cat extends Animal {
    public Cat(String name) {
        super(name);
    }
    
    @Override
    public void makeSound() {
        System.out.println(name + " says Meow!");
    }
}
