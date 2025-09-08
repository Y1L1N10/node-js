/*
 * @Author: Y1L1N10 15040092@qq.com
 * @Date: 2025-08-28 16:51:49
 * @LastEditors: Y1L1N10 15040092@qq.com
 * @LastEditTime: 2025-09-03 00:00:00
 * @FilePath: /node-js/src/examples/arrays.js
 * @Description: 数组操作示例
 */

console.log('=== 数组操作示例 ===');

// 数组合并
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
console.log('数组合并:', arr1.concat(arr2));

// 数组截取
let arr3 = [1, 2, 3, 4, 5];
console.log('数组截取 slice(1, 3):', arr3.slice(1, 3));

// 数组排序
let arr4 = [3, 1, 4, 2];
arr4.sort();
console.log('数组排序:', arr4);

// 数组反转
let arr5 = [1, 2, 3];
arr5.reverse();
console.log('数组反转:', arr5);

// 数组查找
let arr6 = [1, 2, 3, 4, 5];
console.log('indexOf(3):', arr6.indexOf(3));
console.log('includes(6):', arr6.includes(6));

// 数组遍历
let arr7 = [1, 2, 3];
console.log('forEach 遍历:');
arr7.forEach((item) => console.log('  ', item * 2));

// 数组映射
let arr8 = [1, 2, 3];
let arr9 = arr8.map((item) => item * 2);
console.log('map 映射:', arr9);

// 数组过滤
let arr10 = [1, 2, 3, 4, 5];
let arr11 = arr10.filter((item) => item > 2);
console.log('filter 过滤:', arr11);

// 数组归约
let arr12 = [1, 2, 3, 4, 5];
let sum = arr12.reduce((acc, item) => acc + item, 0);
console.log('reduce 归约:', sum);

// 数组解构
let arr13 = [1, 2, 3];
let [a, b, c] = arr13;
console.log('数组解构:', a, b, c);

// 数组去重
let arr14 = [1, 2, 2, 3, 4, 4, 5];
let uniqueArr = [...new Set(arr14)];
console.log('数组去重:', uniqueArr);

console.log('');