/*
 * @Author: Y1L1N10 15040092@qq.com
 * @Date: 2025-08-28 16:51:49
 * @LastEditors: Y1L1N10 15040092@qq.com
 * @LastEditTime: 2025-09-03 00:00:00
 * @FilePath: /node-js/src/examples/classes.js
 * @Description: 类示例
 */

console.log('=== 类示例 ===');

// 传统构造函数的方法
function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.greet = function() {
  console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
};

// ES6 构造函数方法
class Person1 {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }

  // 静态方法
  static createAdult(name) {
    return new Person1(name, 18);
  }
}

// 继承示例
class Student extends Person1 {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  study() {
    console.log(`${this.name} is studying in grade ${this.grade}.`);
  }

  // 重写父类方法
  greet() {
    super.greet();
    console.log(`I'm a student in grade ${this.grade}.`);
  }
}

console.log('传统构造函数示例:');
let person1 = new Person("Alice", 25);
person1.greet();

console.log('ES6 类示例:');
let person2 = new Person1("Bob", 30);
person2.greet();

console.log('静态方法示例:');
let adult = Person1.createAdult("Charlie");
adult.greet();

console.log('继承示例:');
let student = new Student("David", 16, 10);
student.greet();
student.study();

console.log('');