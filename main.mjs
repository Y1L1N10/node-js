import { readFile } from "node:fs/promises";

try {
  const data = await readFile("./data.json", "utf8");

  if (data) {
    console.log("成功读取文件内容:");
    console.log(data);
  } else {
    console.log("文件 'data.json' 为空，无内容输出。");
  }
} catch (err) {
  console.error("读取文件时出错:", err);
}