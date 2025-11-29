// Go基础语法测试

package main

import (
	"fmt"
	"errors"
)

// 常量定义
const (
	Name    = "aiIDE"
	Version = "1.0.0"
	IsTesting = true
)

// 类型定义
type ID int
type Person struct {
	Name string
	Age  int
	ID   ID
}

// 接口定义
type Greeter interface {
	SayHello() string
}

// 方法定义
func (p Person) SayHello() string {
	return fmt.Sprintf("Hello, my name is %s and I'm %d years old.", p.Name, p.Age)
}

// 指针接收者方法
func (p *Person) SetAge(newAge int) {
	if newAge > 0 {
		p.Age = newAge
	}
}

// 结构体嵌套
type Student struct {
	Person
	Grade string
}

// Student方法
func (s Student) Study() string {
	return fmt.Sprintf("%s is studying.", s.Name)
}

// 接口实现
type Animal interface {
	MakeSound() string
}

type Dog struct {
	Name string
}

func (d Dog) MakeSound() string {
	return fmt.Sprintf("%s says Woof!", d.Name)
}

type Cat struct {
	Name string
}

func (c Cat) MakeSound() string {
	return fmt.Sprintf("%s says Meow!", c.Name)
}

// 函数定义
func add(a, b int) int {
	return a + b
}

// 多返回值函数
func divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("division by zero")
	}
	return a / b, nil
}

// 可变参数函数
func sum(numbers ...int) int {
	total := 0
	for _, num := range numbers {
		total += num
	}
	return total
}

// 闭包函数
func makeCounter() func() int {
	count := 0
	return func() int {
		count++
		return count
	}
}

// 主函数
func main() {
	fmt.Println("Hello, World!")

	// 变量声明
	var number int = 42
	floatNum := 3.14
	str := "Hello, Go!"
	boolVal := true

	// 数组
	array := [5]int{1, 2, 3, 4, 5}
	fmt.Println("Array:", array)

	// 切片
	slice := []int{1, 2, 3, 4, 5}
	slice = append(slice, 6)
	fmt.Println("Slice:", slice)

	// 映射
	scores := map[string]int{
		"John": 90,
		"Jane": 95,
		"Bob":  85,
	}
	scores["Alice"] = 92
	fmt.Println("Scores:", scores)

	// 条件语句
	if IsTesting {
		fmt.Println("Testing is enabled")
	} else if number > 50 {
		fmt.Println("Number is greater than 50")
	} else {
		fmt.Println("Testing is disabled")
	}

	// 循环语句
	for i := 0; i < 5; i++ {
		fmt.Printf("Iteration: %d\n", i)
	}

	// for range循环
	for index, value := range slice {
		fmt.Printf("Index: %d, Value: %d\n", index, value)
	}

	// 无限循环
	counter := 0
	for {
		counter++
		if counter > 3 {
			break
		}
		fmt.Printf("Infinite loop iteration: %d\n", counter)
	}

	// 函数调用
	sumResult := add(10, 20)
	fmt.Printf("Sum: %d\n", sumResult)

	// 多返回值函数调用
	divResult, err := divide(10, 2)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	} else {
		fmt.Printf("Division result: %f\n", divResult)
	}

	// 可变参数函数调用
	varArgsSum := sum(1, 2, 3, 4, 5)
	fmt.Printf("Var args sum: %d\n", varArgsSum)

	// 闭包调用
	counterFunc := makeCounter()
	fmt.Printf("Counter: %d\n", counterFunc())
	fmt.Printf("Counter: %d\n", counterFunc())
	fmt.Printf("Counter: %d\n", counterFunc())

	// 结构体实例化
	person := Person{
		Name: "John",
		Age:  30,
		ID:   1,
	}
	fmt.Println(person.SayHello())

	// 指针接收者方法调用
	person.SetAge(31)
	fmt.Println(person.SayHello())

	// 结构体嵌套
	student := Student{
		Person: Person{
			Name: "Jane",
			Age:  20,
			ID:   2,
		},
		Grade: "A",
	}
	fmt.Println(student.SayHello())
	fmt.Println(student.Study())

	// 接口多态
	var animal Animal
	animal = Dog{Name: "Buddy"}
	fmt.Println(animal.MakeSound())

	animal = Cat{Name: "Whiskers"}
	fmt.Println(animal.MakeSound())

	// 类型断言
	var greeter Greeter = person
	fmt.Println(greeter.SayHello())

	// 错误处理
	_, err = divide(10, 0)
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	}

	// 并发goroutine
	ch := make(chan string)
	go func() {
		ch <- "Hello from goroutine"
	}()
	message := <-ch
	fmt.Println(message)

	// 延迟执行
	defer fmt.Println("This will be executed last")
	fmt.Println("This will be executed first")
}
