/*
 * @Author: Y1L1N10 15040092@qq.com
 * @Date: 2025-08-28 16:51:49
 * @LastEditors: Y1L1N10 15040092@qq.com
 * @LastEditTime: 2025-09-08 17:02:28
 * @FilePath: /node-js/index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

//1.define a variable
// var num = 10;
//renumber the variable
// num = 20;
//define another variable
// var _abc = "abc";
/* 多行注释示例 */

//2. print the variable
// console.log(num);
/* 常量定义和错误示例 */
/*

//3. define a Constant
var r = 5;
const PI = 3.14 * r * r;
PI = 3.15; // This will cause an error
console.log(PI);
*/

/* 条件判断和函数定义示例 */
/*
let num = prompt("Enter a number:", "");

if (num > 0) {
  alert(1);
} else if (num < 0) {
  alert(-1);
} else {
  alert(0);
}

function sayHi() {
  alert("Hello" + "World");
}

let sum = (a, b) => a + b;
*/
/* 数组操作完整示例 - 合并、截取、排序、反转、查找、遍历、映射、过滤、归约、解构等 */
/* 
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
//数组合并
console.log(arr1.concat(arr2));
//数组截取
let arr3 = [1, 2, 3, 4, 5];
console.log(arr3.slice(1, 3)); // [b,c]
//数组排序
let arr4 = [3, 1, 4, 2];
arr4.sort();
console.log(arr4); // [1,2,3,4]
//数组反转
let arr5 = [1, 2, 3];
arr5.reverse();
console.log(arr5); // [3,2,1]
//数组查找
let arr6 = [1, 2, 3, 4, 5];
console.log(arr6.indexOf(3)); // 2
console.log(arr6.includes(6)); // false
//数组遍历
let arr7 = [1, 2, 3];
arr7.forEach((item) => console.log(item * 2)); // 2 4 6
//数组映射
let arr8 = [1, 2, 3];
let arr9 = arr8.map((item) => item * 2);
console.log(arr9); // [2,4,6]
//数组过滤
let arr10 = [1, 2, 3, 4, 5];
let arr11 = arr10.filter((item) => item > 2);
console.log(arr11); // [3,4,5]
//数组归约
let arr12 = [1, 2, 3, 4, 5];
let sum = arr12.reduce((acc, item) => acc + item, 0);
console.log(sum); // 15
//数组解构
let arr13 = [1, 2, 3];
let [a, b, c] = arr13;
console.log(a, b, c); // 1 2 3
//对象解构
let obj = { name: "Alice", age: 25 };
let { name, age } = obj;
console.log(name, age); // Alice 25
//对象属性简写
let name1 = "Bob";
let age1 = 30;
let obj1 = { name1, age1 };
console.log(obj1); // {name1: "Bob", age1: 30}
//对象展开运算符
let obj2 = { a: 1, b: 2 };
let obj3 = { ...obj2, c: 3 };
console.log(obj3); // {a: 1, b: 2, c: 3}
//字符串模板
let name2 = "Charlie";
let greeting = `Hello, ${name2}!`;
console.log(greeting); // Hello, Charlie!

//函数创建方式
function add(x, y) {
  return x + y;
}

let add1 = function (x, y) {
  return x + y;
};

let add2 = (x, y) => x + y;

console.log(add(2, 3)); // 5
console.log(add1(2, 4)); // 5
console.log(add2(2, 5)); // 5

//拓展运算符

//数组去重
let arr14 = [1, 2, 2, 3, 4, 4, 5];
//new Set() 方法创建一个Set对象，Set对象允许你存储任何类型的唯一值，无论是原始值还是对象引用。
//...arr14 使用扩展运算符将Set对象展开成一个新的数组。
let uniqueArr = [...new Set(arr14)];
console.log(uniqueArr); // [1,2,3,4,5]

 */
//传统构造函数的方法
/* 传统构造函数方法示例 */
/* function Person(name, age) {
  this.name = name;
  this.age = age;
} */

//新构造函数方法
/* class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old.`
    );
  }
}
//es6构造函数方法
let person1 = new Person("yilin", 25);
person1.greet();

//继承
class Person2 extends Person {
  constructor(name, age, gender) {
    super(name, age);
    this.gender = gender;
  }

  sayHello() {
    console.log(
      `Im person1's son my name is ${this.name} , ${this.age} years old, also,Im a ${this.gender}`
    );
  }
}

let yilin = new Person2("yilin", 20, "meal");
yilin.sayHello(); */

/* 箭头函数完整教程 - 包含基础语法、this绑定、数组方法应用、高阶函数、注意事项等 */
// ========== 箭头函数完整教程 ==========

// 1. 基础语法
/* console.log("=== 箭头函数基础语法 ===");

// 1.1 基本形式
const add = (a, b) => a + b;
console.log(`基本形式:`, add(2, 3)); // 5

// 1.2 无参数
const sayHello = () => "Hello World!";
console.log("无参数:", sayHello()); // Hello World!

// 1.3 单个参数（可以省略括号）
const square = (x) => x * x;
console.log("单个参数:", square(4)); // 16

// 1.4 多行代码（需要花括号和return）
const multiply = (a, b) => {
  const result = a * b;
  return result;
};
console.log("多行代码:", multiply(3, 4)); // 12

// 1.5 返回对象字面量（需要用括号包裹） 当箭头函数想直接返回一个对象字面量时，必须用圆括号 `()` 将其包裹起来。
const createPerson = (name, age) => ({ name, age });
console.log("返回对象:", createPerson("张三", 25)); // {name: "张三", age: 25}

// 2. 与传统函数的对比
console.log("\n=== 与传统函数对比 ===");

// 传统函数
function traditionalAdd(a, b) {
  return a + b;
}

// 函数表达式
const expressionAdd = function (a, b) {
  return a + b;
};

// 箭头函数
const arrowAdd = (a, b) => a + b;

console.log("传统函数:", traditionalAdd(1, 2));
console.log("函数表达式:", expressionAdd(1, 2));
console.log("箭头函数:", arrowAdd(1, 2));

// 3. this绑定规则（重要！）
console.log("\n=== this绑定规则 ===");

// 传统函数的this指向
const traditionalObj = {
  name: "传统函数",
  methods: {
    showName: function () {
      console.log("传统函数this:", this.name); // undefined，因为this指向methods对象
    },
    showNameArrow: () => {
      console.log("箭头函数this:", this.name); // undefined，因为this指向全局对象
    },
  },
};

traditionalObj.methods.showName();
traditionalObj.methods.showNameArrow();

// 箭头函数在对象方法中的正确用法
const arrowObj = {
  name: "箭头函数对象",
  regularMethod: function () {
    console.log("普通方法:", this.name);

    // 箭头函数继承外部this
    setTimeout(() => {
      console.log("箭头函数中的this:", this.name); // 正确指向arrowObj
    }, 100);
  },
};

arrowObj.regularMethod();

// 4. 箭头函数没有arguments对象
console.log("\n=== arguments对象对比 ===");

const traditionalFunc = function () {
  console.log("传统函数arguments:", arguments);
};

const arrowFunc = () => {
  console.log("箭头函数arguments:", arguments); // ReferenceError: arguments is not defined
};

traditionalFunc(1, 2, 3);
// arrowFunc(1, 2, 3); // 这行会报错

// 箭头函数使用剩余参数替代arguments
const arrowWithRest = (...args) => {
  console.log("箭头函数剩余参数:", args);
};

arrowWithRest(1, 2, 3, 4, 5);

// 5. 箭头函数不能作为构造函数
console.log("\n=== 构造函数对比 ===");

const TraditionalConstructor = function (name) {
  this.name = name;
};

const ArrowConstructor = (name) => {
  this.name = name;
};

const traditionalInstance = new TraditionalConstructor("传统构造函数");
console.log("传统构造函数实例:", traditionalInstance);

try {
  const arrowInstance = new ArrowConstructor("箭头构造函数");
  console.log("箭头构造函数实例:", arrowInstance);
} catch (error) {
  console.log("箭头函数不能作为构造函数:", error.message);
}

// 6. 箭头函数没有prototype属性
console.log("\n=== prototype属性对比 ===");
console.log("传统函数prototype:", TraditionalConstructor.prototype);
console.log("箭头函数prototype:", ArrowConstructor.prototype);

// 7. 箭头函数在数组方法中的应用
console.log("\n=== 数组方法中的应用 ===");

const numbers = [1, 2, 3, 4, 5];

// map
const doubled = numbers.map((num) => num * 2);
console.log("map:", doubled);

// filter 过滤器
const evens = numbers.filter((num) => num % 2 === 0);
console.log("filter:", evens);

// reduce
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("reduce:", sum);

// forEach
numbers.forEach((num, index) => {
  console.log(`forEach - 索引${index}: ${num}`);
});

// find
const found = numbers.find((num) => num > 3);
console.log("find:", found);

// some
const hasEven = numbers.some((num) => num % 2 === 0);
console.log("some:", hasEven);

// every
const allPositive = numbers.every((num) => num > 0);
console.log("every:", allPositive);

// 8. 箭头函数在高阶函数中的应用
console.log("\n=== 高阶函数应用 ===");

// 函数工厂
const createMultiplier = (factor) => {
  return (number) => number * factor;
};

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log("double(5):", double(5)); // 10
console.log("triple(5):", triple(5)); // 15

// 函数组合
const compose = (f, g) => (x) => f(g(x));

const addOne = (x) => x + 1;
const multiplyByTwo = (x) => x * 2;

const addOneThenMultiplyByTwo = compose(multiplyByTwo, addOne);
console.log("函数组合:", addOneThenMultiplyByTwo(5)); // 12

// 9. 箭头函数的注意事项
console.log("\n=== 注意事项 ===");

// 9.1 箭头函数不适合作为对象方法
const badExample = {
  name: "bad",
  show: () => {
    console.log("不推荐的用法:", this.name); // this指向全局
  },
};

// 9.2 箭头函数在事件处理中的使用
const button = document.createElement("button");
button.textContent = "点击我";
document.body.appendChild(button);

// 正确的事件处理（使用普通函数或bind）
button.addEventListener("click", function () {
  console.log("事件处理中的this:", this); // 指向button
});

// 10. 箭头函数的性能考虑
console.log("\n=== 性能考虑 ===");

// 大量调用时的性能测试
const largeArray = Array.from({ length: 1000000 }, (_, i) => i);

console.time("传统函数map");
largeArray.map(function (x) {
  return x * 2;
});
console.timeEnd("传统函数map");

console.time("箭头函数map");
largeArray.map((x) => x * 2);
console.timeEnd("箭头函数map");

// 11. 实际应用示例
console.log("\n=== 实际应用示例 ===");

// 11.1 异步操作
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("数据获取成功");
    }, 1000);
  });
};

fetchData().then((data) => console.log("Promise结果:", data));

// 11.2 链式调用
const processData = (data) => {
  return data
    .filter((item) => item.active)
    .map((item) => ({ ...item, processed: true }))
    .sort((a, b) => a.id - b.id);
};

const sampleData = [
  { id: 2, active: true, name: "B" },
  { id: 1, active: false, name: "A" },
  { id: 3, active: true, name: "C" },
];

console.log("数据处理示例:", processData(sampleData));

// 12. 最佳实践总结
console.log("\n=== 最佳实践总结 ===");

console.log("1. 在数组方法中优先使用箭头函数");
console.log("2. 在需要保留this上下文时使用箭头函数");
console.log("3. 避免在对象方法中使用箭头函数");
console.log("4. 不要用箭头函数作为构造函数");
console.log("5. 在简单的一行函数中使用箭头函数");
console.log("6. 在需要arguments对象时使用传统函数");
console.log("7. 在事件处理器中谨慎使用箭头函数");

console.log("\n=== 箭头函数教程结束 ===");
 */

// ========== Promise 完整教程 ==========

console.log("=== Promise 基础教程 ===");

// 1. Promise 基本概念
console.log("\n1. Promise 基本概念");

// Promise 三种状态：
// - Pending（进行中）：初始状态
// - Fulfilled（已成功）：操作成功完成
// - Rejected（已失败）：操作失败

// 2. 创建 Promise
console.log("\n2. 创建 Promise");

const promise1 = new Promise((resolve, reject) => {
  // 异步操作
  setTimeout(() => {
    resolve("操作成功！");
  }, 1000);
});

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject(new Error("操作失败！"));
  }, 1500);
});

// 3. 使用 then 和 catch
console.log("\n3. then 和 catch 的使用");

promise1
  .then((result) => {
    console.log("成功:", result);
  })
  .catch((error) => {
    console.log("失败:", error.message);
  });

promise2
  .then((result) => {
    console.log("成功:", result);
  })
  .catch((error) => {
    console.log("失败:", error.message);
  });

// 4. Promise 链式调用
console.log("\n4. Promise 链式调用");

new Promise((resolve, reject) => {
  setTimeout(() => resolve(10), 1000);
})
  .then((result) => {
    console.log("第一步:", result);
    return result * 2;
  })
  .then((result) => {
    console.log("第二步:", result);
    return result + 5;
  })
  .then((result) => {
    console.log("最终结果:", result);
  })
  .catch((error) => {
    console.log("错误:", error.message);
  });

// 5. Promise.all - 等待所有 Promise 完成
console.log("\n5. Promise.all");

const promiseAll1 = Promise.resolve(3);
const promiseAll2 = 42;
const promiseAll3 = new Promise((resolve) => {
  setTimeout(resolve, 100, "foo");
});

Promise.all([promiseAll1, promiseAll2, promiseAll3])
  .then((values) => {
    console.log("Promise.all 结果:", values);
  })
  .catch((error) => {
    console.log("Promise.all 错误:", error.message);
  });

// 6. Promise.race - 返回最先完成的 Promise
console.log("\n6. Promise.race");

const promiseRace1 = new Promise((resolve) => {
  setTimeout(resolve, 500, "第一个完成");
});

const promiseRace2 = new Promise((resolve) => {
  setTimeout(resolve, 1000, "第二个完成");
});

Promise.race([promiseRace1, promiseRace2])
  .then((value) => {
    console.log("Promise.race 结果:", value);
  })
  .catch((error) => {
    console.log("Promise.race 错误:", error.message);
  });

// 7. Promise.allSettled - 等待所有 Promise 完成（不管成功失败）
console.log("\n7. Promise.allSettled");

const promiseSettled1 = Promise.resolve(3);
const promiseSettled2 = new Promise((resolve, reject) => {
  setTimeout(reject, 100, "失败");
});

Promise.allSettled([promiseSettled1, promiseSettled2]).then((results) => {
  console.log("Promise.allSettled 结果:", results);
});

// 8. Promise.any - 返回最先成功的 Promise
console.log("\n8. Promise.any");

const promiseAny1 = Promise.reject("错误1");
const promiseAny2 = Promise.reject("错误2");
const promiseAny3 = Promise.resolve("成功");

Promise.any([promiseAny1, promiseAny2, promiseAny3])
  .then((value) => {
    console.log("Promise.any 结果:", value);
  })
  .catch((error) => {
    console.log("Promise.any 错误:", error.message);
  });

// 9. 实际应用示例
console.log("\n9. 实际应用示例");

// 模拟 API 请求
const fetchData = (url) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url.includes("error")) {
        reject(new Error("网络错误"));
      } else {
        resolve({ data: `来自 ${url} 的数据`, timestamp: Date.now() });
      }
    }, Math.random() * 1000);
  });
};

// 使用 Promise 处理多个请求
fetchData("/api/users")
  .then((userData) => {
    console.log("用户数据:", userData);
    return fetchData("/api/posts");
  })
  .then((postData) => {
    console.log("帖子数据:", postData);
    return fetchData("/api/comments");
  })
  .then((commentData) => {
    console.log("评论数据:", commentData);
  })
  .catch((error) => {
    console.log("请求失败:", error.message);
  });

// 10. async/await 基础
console.log("\n10. async/await 基础");

const asyncFunction = async () => {
  try {
    console.log("开始执行 async 函数");

    // 等待 Promise 完成
    const result = await new Promise((resolve) => {
      setTimeout(() => resolve("async/await 结果"), 1000);
    });

    console.log("async/await 结果:", result);

    // 错误处理示例
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => reject(new Error("async 错误")), 500);
      });
    } catch (error) {
      console.log("async 错误捕获:", error.message);
    }
  } catch (error) {
    console.log("外层错误:", error.message);
  }
};

asyncFunction();

// 11. 并行处理
console.log("\n11. 并行处理");

const parallelProcessing = async () => {
  try {
    const [users, posts, comments] = await Promise.all([
      fetchData("/api/users"),
      fetchData("/api/posts"),
      fetchData("/api/comments"),
    ]);

    console.log("并行处理结果:");
    console.log("- 用户:", users);
    console.log("- 帖子:", posts);
    console.log("- 评论:", comments);
  } catch (error) {
    console.log("并行处理错误:", error.message);
  }
};

parallelProcessing();

// 12. 最佳实践总结
console.log("\n12. Promise 最佳实践");

console.log("1. 总是使用 catch() 或 try/catch 处理错误");
console.log("2. 链式调用时，确保每个 then 都返回值");
console.log("3. 使用 async/await 让代码更易读");
console.log("4. 并行操作使用 Promise.all()");
console.log("5. 需要所有结果时使用 Promise.allSettled()");
console.log("6. 避免在 async 函数中混合使用 then/catch");
console.log("7. 记得处理 Promise 拒绝情况");

console.log("\n=== Promise 教程结束 ===");

//Async awit
