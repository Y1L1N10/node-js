/*
 * @Author: Y1L1N10 15040092@qq.com
 * @Date: 2025-08-28 16:51:49
 * @LastEditors: Y1L1N10 15040092@qq.com
 * @LastEditTime: 2025-09-03 00:00:00
 * @FilePath: /node-js/src/index.js
 * @Description: JavaScript 学习项目主入口文件
 */

// 导入各个模块的示例
import './examples/arrays.js';
import './examples/objects.js';
import './examples/functions.js';
import './examples/classes.js';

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

Promise.allSettled([promiseSettled1, promiseSettled2])
  .then((results) => {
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
    
    const result = await new Promise((resolve) => {
      setTimeout(() => resolve("async/await 结果"), 1000);
    });
    
    console.log("async/await 结果:", result);
    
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

console.log('=== JavaScript 学习项目 ===');
console.log('所有示例模块已加载完成');
console.log('你可以单独运行各个示例文件：');
console.log('  npm run arrays  # 数组操作示例');
console.log('  npm run objects  # 对象操作示例');
console.log('  npm run functions  # 函数示例');
console.log('  npm run classes  # 类示例');
console.log('  npm run file-demo  # 文件操作示例');