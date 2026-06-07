# CC 红绿灯（Tauri 2 版）

Claude Code 桌面状态指示器：红 = 思考中、黄 = 等待确认、绿 = 已完成。
通过自动注入 Claude Code hooks 把状态写到 `~/.claude/cc_traffic_light_state`，
Rust 后台 300ms 轮询，推给前端展示。

## 开发

```bash
npm install
npm run dev       # vite + tauri 热重载
```

## 打包免安装版（单 exe，约 3–5 MB）

需要 Visual Studio Build Tools 2022 的 C++ 工作负载（已装好）。

```bash
# 在 Developer Command Prompt 里（或 source vcvars64.bat 之后）
npm run build
cd src-tauri && cargo build --release
```

产物：`src-tauri/target/release/cc-traffic-light.exe`

Win 11 自带 WebView2 Runtime，双击即可运行。

## 打包带安装器（.exe / .dmg）

```bash
npm run bundle
```
