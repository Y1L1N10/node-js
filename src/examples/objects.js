/*
 * @Author: Y1L1N10 15040092@qq.com
 * @Date: 2025-08-28 16:51:49
 * @LastEditors: Y1L1N10 15040092@qq.com
 * @LastEditTime: 2025-09-03 00:00:00
 * @FilePath: /node-js/src/examples/objects.js
 * @Description: 对象操作示例
 */

console.log('=== 对象操作示例 ===');

// 对象解构
let obj = { name: "Alice", age: 25 };
let { name, age } = obj;
console.log('对象解构:', name, age);

// 对象属性简写
let name1 = "Bob";
let age1 = 30;
let obj1 = { name1, age1 };
console.log('对象属性简写:', obj1);

// 对象展开运算符
let obj2 = { a: 1, b: 2 };
let obj3 = { ...obj2, c: 3 };
console.log('对象展开运算符:', obj3);

// 对象方法
let person = {
  firstName: "John",
  lastName: "Doe",
  
  // 传统方法
  getFullName: function() {
    return this.firstName + " " + this.lastName;
  },
  
  // ES6 方法简写
  getInfo() {
    return `${this.firstName} is ${this.age || 30} years old`;
  }
};

console.log('对象方法调用:');
console.log('  getFullName():', person.getFullName());
console.log('  getInfo():', person.getInfo());

// 对象属性动态设置
let dynamicKey = "score";
let student = {};
student[dynamicKey] = 95;
console.log('动态属性设置:', student);

// 对象合并
let defaults = { theme: "light", lang: "en" };
let userPrefs = { theme: "dark", fontSize: 14 };
let merged = { ...defaults, ...userPrefs };
console.log('对象合并:', merged);

console.log('');