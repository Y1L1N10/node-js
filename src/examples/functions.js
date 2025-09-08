/*
 * @Author: Y1L1N10 15040092@qq.com
 * @Date: 2025-08-28 16:51:49
 * @LastEditors: Y1L1N10 15040092@qq.com
 * @LastEditTime: 2025-09-03 00:00:00
 * @FilePath: /node-js/src/examples/functions.js
 * @Description: 函数示例
 */

console.log('=== 函数示例 ===');

// 函数创建方式
function add(x, y) {
  return x + y;
}

let add1 = function (x, y) {
  return x + y;
};

let add2 = (x, y) => x + y;

console.log('函数调用结果:');
console.log('  add(2, 3):', add(2, 3));
console.log('  add1(2, 4):', add1(2, 4));
console.log('  add2(2, 5):', add2(2, 5));

// 函数参数默认值
function greet(name = "World") {
  return `Hello, ${name}!`;
}

console.log('默认参数示例:');
console.log('  greet():', greet());
console.log('  greet("Alice"):', greet("Alice"));

// 函数剩余参数
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log('剩余参数示例:');
console.log('  sum(1, 2, 3, 4, 5):', sum(1, 2, 3, 4, 5));

// 函数柯里化
function multiply(a) {
  return function(b) {
    return function(c) {
      return a * b * c;
    };
  };
}

console.log('函数柯里化:');
console.log('  multiply(2)(3)(4):', multiply(2)(3)(4));

// 高阶函数
function withLogging(fn) {
  return function(...args) {
    console.log(`调用函数 ${fn.name} 参数:`, args);
    const result = fn(...args);
    console.log('函数结果:', result);
    return result;
  };
}

const loggedAdd = withLogging(add);
console.log('高阶函数示例:');
loggedAdd(10, 20);

// 字符串模板
let name2 = "Charlie";
let greeting = `Hello, ${name2}!`;
console.log('字符串模板:', greeting);

console.log('');