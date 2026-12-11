# 一息（Web 构建）

《一息》Godot 4.7 Web 导出版本。

## 在线试玩

**https://xiaoxuyyds.github.io/yixi/**

首次打开需要加载约 39MB 的 wasm，通常 30–60 秒；之后浏览器会缓存。

- 手机横屏/竖屏均可，推荐竖屏。
- 按住蓄力、拖动定斩、松手出刀；轻点闪步。
- 进度保存在浏览器 localStorage。

## 说明

- 本仓库是构建产物，源码在本地 Godot 工程。
- `index.wasm` 被拆成 `wasm.part0..2`，由 `loader.js` 从 jsDelivr 拼接加载，以避开 GitHub Pages 在国内的慢速。
- Gitee Pages 服务已下线，本仓库仅作国内镜像。

## 本地运行

```powershell
node serve.js
# http://127.0.0.1:8090
```