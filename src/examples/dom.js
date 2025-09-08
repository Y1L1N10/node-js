/*
 * @Author: Y1L1N10 15040092@qq.com
 * @Date: 2025-09-03 00:00:00
 * @LastEditors: Y1L1N10 15040092@qq.com
 * @LastEditTime: 2025-09-04 15:41:17
 * @FilePath: /node-js/src/examples/dom.js
 * @Description: DOM 操作示例
 */

console.log("=== DOM 操作示例 ===");

// 等待 DOM 加载完成
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM 已加载完成，开始演示 DOM 操作");

  // 1. 获取元素
  console.log("\n1. 获取元素示例:");

  // 通过 ID 获取元素
  const titleElement = document.getElementById("main-title");
  console.log("通过 ID 获取标题:", titleElement);

  // 通过类名获取元素
  const boxElements = document.getElementsByClassName("box");
  console.log("通过类名获取盒子:", boxElements);

  // 通过标签名获取元素
  const paragraphElements = document.getElementsByTagName("p");
  console.log("通过标签名获取段落:", paragraphElements);

  // 通过 querySelector 获取元素
  const firstBox = document.querySelector(".box");
  console.log("querySelector 获取第一个盒子:", firstBox);

  // 通过 querySelectorAll 获取元素集合
  const allBoxes = document.querySelectorAll(".box");
  console.log("querySelectorAll 获取所有盒子:", allBoxes);

  // 2. 修改元素内容
  console.log("\n2. 修改元素内容??");

  // 修改文本内容
  titleElement.textContent = "DOM 操作演示 - 已修改";
  console.log("标题内容已修改");

  // 修改 HTML 内容
  const contentDiv = document.getElementById("content");
  contentDiv.innerHTML =
    '<p style="color: blue;">这是通过 innerHTML 修改的内容</p>';
  console.log("内容区域 HTML 已修改");

  // 3. 修改元素样式
  console.log("\n3. 修改元素样式:");

  // 直接修改样式
  firstBox.style.backgroundColor = "#ff6b6b";
  firstBox.style.border = "2px solid #333";
  console.log("第一个盒子样式已修改");

  // 添加/删除类名
  const secondBox = document.querySelectorAll(".box")[1];
  secondBox.classList.add("highlight");
  console.log("第二个盒子添加了 highlight 类");

  // 切换类名
  const thirdBox = document.querySelectorAll(".box")[2];
  thirdBox.classList.toggle("highlight");
  console.log("第三个盒子切换了 highlight 类");

  // 4. 创建和插入元素
  console.log("\n4. 创建和插入元素:");

  // 创建新元素
  const newParagraph = document.createElement("p");
  newParagraph.textContent = "这是一个新创建的段落";
  newParagraph.style.color = "green";

  // 插入到容器中
  const container = document.getElementById("container");
  container.appendChild(newParagraph);
  console.log("新段落已添加到容器中");

  // 创建带属性的元素
  const newButton = document.createElement("button");
  newButton.textContent = "点击我";
  newButton.id = "dynamic-button";
  newButton.className = "btn";

  // 在指定位置插入
  container.insertBefore(newButton, newParagraph);
  console.log("新按钮已插入到段落之前");

  // 5. 事件处理
  console.log("\n5. 事件处理:");

  // 为动态创建的按钮添加点击事件
  newButton.addEventListener("click", function () {
    alert("你点击了动态创建的按钮！");
    console.log("动态按钮被点击");

    // 联动效果：动态按钮被点击时创建新的盒子
    const boxesContainer = document.getElementById("boxes-container");
    const newBox = document.createElement("div");
    newBox.className = "box";
    newBox.textContent = `盒子 ${allBoxes.length + 1}`;

    // 随机颜色
    const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#ffeaa7"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    newBox.style.backgroundColor = randomColor;

    // 添加点击事件（联动效果）
    newBox.addEventListener("click", function () {
      this.style.transform = "scale(1.1)";

      // 更新内容区域
      const contentDiv = document.getElementById("content");
      contentDiv.innerHTML = `<p style="color: purple;">这是动态创建的盒子！</p>`;

      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 200);
    });

    // 添加鼠标悬停效果
    newBox.addEventListener("mouseenter", function () {
      this.style.opacity = "0.8";
      this.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
    });

    newBox.addEventListener("mouseleave", function () {
      this.style.opacity = "1";
      this.style.boxShadow = "none";
    });

    boxesContainer.appendChild(newBox);

    // 更新控制台输出
    const consoleOutput = document.getElementById("console-output");
    consoleOutput.textContent += `动态创建了新的盒子：盒子 ${
      allBoxes.length + 1
    }\n`;
  });

  // 为所有盒子添加点击事件
  allBoxes.forEach((box, index) => {
    box.addEventListener("click", function () {
      console.log(`盒子 ${index + 1} 被点击`);

      // 联动效果：点击盒子时改变其他相关元素
      this.style.transform = "scale(1.1)";

      // 更新内容区域显示点击信息
      const contentDiv = document.getElementById("content");
      contentDiv.innerHTML = `<p style="color: red;">你点击了盒子 ${
        index + 1
      }！</p>`;

      // 改变背景颜色并同步到标题
      const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#ffeaa7"];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      this.style.backgroundColor = randomColor;

      // 联动更新标题颜色
      const titleElement = document.getElementById("main-title");
      titleElement.style.color = randomColor;

      // 在控制台输出区域添加点击记录
      const consoleOutput = document.getElementById("console-output");
      consoleOutput.textContent += `用户点击了盒子 ${
        index + 1
      }，颜色变为 ${randomColor}\n`;

      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 200);
    });

    // 添加鼠标悬停效果
    box.addEventListener("mouseenter", function () {
      this.style.opacity = "0.8";
      this.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
    });

    box.addEventListener("mouseleave", function () {
      this.style.opacity = "1";
      this.style.boxShadow = "none";
    });
  });

  // 为现有的按钮添加事件
  const existingButton = document.getElementById("test-button");
  existingButton.addEventListener("click", function () {
    console.log("测试按钮被点击");
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    document.body.style.backgroundColor = randomColor;

    // 联动效果：改变背景时同时改变所有盒子的边框
    const allBoxes = document.querySelectorAll(".box");
    allBoxes.forEach((box) => {
      box.style.border = "3px solid " + randomColor;
      box.classList.add("pulse");

      setTimeout(() => {
        box.classList.remove("pulse");
      }, 1000);
    });

    // 更新控制台输出
    const consoleOutput = document.getElementById("console-output");
    consoleOutput.textContent += `背景颜色变为 ${randomColor}\n`;
  });

  // 6. 属性操作
  console.log("\n6. 属性操作:");

  // 获取属性
  const linkElement = document.getElementById("test-link");
  console.log("链接 href 属性:", linkElement.getAttribute("href"));

  // 设置属性
  linkElement.setAttribute("target", "_blank");
  linkElement.setAttribute("title", "这是一个测试链接");
  console.log("链接属性已设置");

  // 删除属性
  const removeAttrButton = document.getElementById("remove-attr-btn");
  removeAttrButton.addEventListener("click", function () {
    linkElement.removeAttribute("target");
    console.log("链接 target 属性已移除");
  });

  // 7. 表单操作
  console.log("\n7. 表单操作:");

  const nameInput = document.getElementById("name-input");
  const nameDisplay = document.getElementById("name-display");

  // 监听输入变化
  nameInput.addEventListener("input", function () {
    nameDisplay.textContent = this.value || "请输入你的名字";
    console.log("输入框内容:", this.value);

    // 联动效果：根据输入长度改变输入框样式
    const inputLength = this.value.length;
    if (inputLength > 0) {
      this.style.borderColor = "#4CAF50";
      this.style.boxShadow = "0 0 5px rgba(76, 175, 80, 0.3)";
    } else {
      this.style.borderColor = "#ddd";
      this.style.boxShadow = "none";
    }

    // 根据输入内容更新标题
    const titleElement = document.getElementById("main-title");
    if (this.value) {
      titleElement.textContent = `DOM 操作演示 - 欢迎 ${this.value}`;
    } else {
      titleElement.textContent = "DOM 操作演示";
    }
  });

  const submitButton = document.getElementById("submit-btn");
  submitButton.addEventListener("click", function () {
    const name = nameInput.value;
    if (name) {
      console.log("表单提交，名字:", name);
      alert(`你好，${name}！`);

      // 联动效果：提交成功后创建个性化盒子
      const boxesContainer = document.getElementById("boxes-container");
      const personalBox = document.createElement("div");
      personalBox.className = "box";
      personalBox.textContent = name;
      personalBox.style.backgroundColor = "#9c27b0";
      personalBox.style.fontSize = "14px";

      // 添加点击事件
      personalBox.addEventListener("click", function () {
        this.style.transform = "scale(1.1) rotate(5deg)";
        setTimeout(() => {
          this.style.transform = "scale(1) rotate(0deg)";
        }, 300);

        // 更新内容区域
        const contentDiv = document.getElementById("content");
        contentDiv.innerHTML = `<p style="color: purple;">这是 ${name} 的专属盒子！</p>`;
      });

      boxesContainer.appendChild(personalBox);

      // 更新控制台输出
      const consoleOutput = document.getElementById("console-output");
      consoleOutput.textContent += `为 ${name} 创建了专属盒子\n`;
    } else {
      console.log("表单提交，名字为空");
      alert("请输入你的名字");

      // 输入框抖动效果
      nameInput.style.animation = "shake 0.5s";
      setTimeout(() => {
        nameInput.style.animation = "";
      }, 500);
    }
  });

  // 8. 遍历 DOM
  console.log("\n8. 遍历 DOM:");

  // 遍历子元素
  const containerChildren = container.children;
  console.log("容器的子元素数量:", containerChildren.length);

  for (let child of containerChildren) {
    console.log("子元素:", child.tagName, child.textContent.trim());
  }

  // 遍历父元素
  const parentElement = firstBox.parentElement;
  console.log("第一个盒子的父元素:", parentElement.tagName);

  // 遍历兄弟元素
  const nextSibling = firstBox.nextElementSibling;
  console.log("第一个盒子的下一个兄弟元素:", nextSibling);

  const prevSibling = firstBox.previousElementSibling;
  console.log("第一个盒子的上一个兄弟元素:", prevSibling);

  // 9. 删除元素
  console.log("\n9. 删除元素:");

  const deleteButton = document.getElementById("delete-btn");
  deleteButton.addEventListener("click", function () {
    const boxes = document.querySelectorAll(".box");
    if (boxes.length > 0) {
      const lastBox = boxes[boxes.length - 1];
      lastBox.remove();
      console.log("删除了最后一个盒子");
    } else {
      console.log("没有盒子可以删除");
    }
  });

  console.log("\n=== DOM 操作演示完成 ===");
  console.log("请在浏览器中打开对应的 HTML 文件查看效果");
});
