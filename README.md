# AI 年度清单 · v3.0.1

把这一年和 AI 一起完成的事，做成一份会动的年报。

[下载十套动效预览页](https://github.com/leix198706-bot/ai-year-review/releases/download/v3.0.1/ai-year-review.html) · [GitHub 安装包](https://github.com/leix198706-bot/ai-year-review/releases/tag/v3.0.1) · [统计口径](references/sources.md) · [作品与故事](references/story.md)

- **回顾用量**　按北京时间合并活跃日，查看每月用量、最长连续天数和平台足迹。缺失的 Token 不推算。
- **呈现作品**　加入第一句提问、里程碑与作品原图，也可以只展示统计。
- **选择风格**　纸上造物局、双色印刷、光的档案馆、水墨长卷、像素冒险、复古胶片、建筑蓝图、剪纸灯影、极简瑞士海报、深空航行。
- **保存与分享**　生成可离线翻阅的互动 HTML，按需导出 9∶16 视频、PNG 海报、开场和片尾。

十套演示均使用 2026 年虚构数据。回顾这一年时显示 2026，展望下一年时显示 2027。制作自己的报告时，年份随所选年份变化。下载预览页后，在电脑浏览器打开即可。安装技能后再制作自己的年报。

## 从 GitHub 安装

### 方式一　复制给本机 AI

在支持本地文件和联网下载的 Codex、Claude Code 或 WorkBuddy 中发送以下文字。已有同名技能时先把旧版备份到 skills 目录以外。

> 请从 https://github.com/leix198706-bot/ai-year-review 安装 v3.0.1 的 ai-year-review 到当前客户端的个人技能目录。请先检查代码与安装目标，使用仓库根目录的 SKILL.md、agents、assets、references 和 scripts。若目标已存在就停止，保留原文件。安装后检查文件是否齐全，告诉我如何在新对话中使用。不要读取我的对话记录、额外安装依赖或上传资料。

### 方式二　下载 GitHub Release

只选一行。也可下载[完整分享包](https://github.com/leix198706-bot/ai-year-review/releases/download/v3.0.1/ai-year-review-v3.0.1.zip)，解压后打开 **00-安装与使用.html**。完整包内有虚构样例、CSV 模板和可选的 Python 安装器，不能把完整包直接导入客户端。

| 平台 | 下载 | 安装方法 |
| --- | --- | --- |
| Codex | [通用 ZIP](https://github.com/leix198706-bot/ai-year-review/releases/download/v3.0.1/ai-year-review-Codex-Claude-Code.zip) | 解压，把 ai-year-review 放进 ~/.codex/skills/ |
| Claude Code | [通用 ZIP](https://github.com/leix198706-bot/ai-year-review/releases/download/v3.0.1/ai-year-review-Codex-Claude-Code.zip) | 解压，把 ai-year-review 放进 ~/.claude/skills/ |
| WorkBuddy | [专用 ZIP](https://github.com/leix198706-bot/ai-year-review/releases/download/v3.0.1/ai-year-review-WorkBuddy.zip) | 技能 → 添加技能 → 上传技能，选择本行 ZIP。或解压到 ~/.workbuddy/skills/ |
| 豆包工作 | [本地测试 ZIP](https://github.com/leix198706-bot/ai-year-review/releases/download/v3.0.1/ai-year-review-DoubaoWork-TEST.zip) | 仅验证解压后用自备 CSV 运行本地脚本。客户端导入与脚本权限未验证，无法自动读取历史 |

Windows 资源管理器中将 ~/ 换成 %USERPROFILE%\，路径分隔符用反斜杠。自定义目录以客户端设置为准。文件应是 skills/ai-year-review/SKILL.md，避免多套一层文件夹。安装后重启客户端并新建对话。

### 方式三　用 Git 安装

已安装 Git 的用户可以在 macOS 终端或 Windows PowerShell 中**只执行对应的一行**。以下命令固定到 v3.0.1，如目标目录非空，Git 会停止。

~~~sh
# Codex
git clone --depth 1 --branch v3.0.1 https://github.com/leix198706-bot/ai-year-review.git "$HOME/.codex/skills/ai-year-review"

# Claude Code
git clone --depth 1 --branch v3.0.1 https://github.com/leix198706-bot/ai-year-review.git "$HOME/.claude/skills/ai-year-review"

# WorkBuddy
git clone --depth 1 --branch v3.0.1 https://github.com/leix198706-bot/ai-year-review.git "$HOME/.workbuddy/skills/ai-year-review"
~~~

## 生成第一份报告

Codex 可输入 $ai-year-review，Claude Code 可输入 /ai-year-review，WorkBuddy 选择已安装的技能。新建对话，按需修改年份和授权范围。

> 请使用 ai-year-review 生成我今年的 AI 年报。先检查环境，只统计本机 Codex、Claude Code 和 WorkBuddy 的使用记录，合并同日活动，注明数据缺口。等我核对结果后，再生成十种风格可切换的互动年报。不要上传资料或发布。

> 请使用我随后提供的作品原图，帮我整理作品故事。确认后导出双色印刷版竖屏 MP4 和分享海报，保留原图比例，视频静音。

### 先用虚构记录试跑

需要 Python 3.9+。在克隆得到的仓库根目录运行，Windows 可把 python3 换成 py -3。以下命令只导入示例表，不扫描个人历史。输出目录必须尚不存在。

~~~sh
python3 -B -X utf8 scripts/year.py 2026 ../demo-2026 --through 2026-11-30 --csv examples/daily.csv --story examples/story.json --mode html
~~~

用浏览器打开上一级目录的 demo-2026/成品/index.html。样例包含 65 个活跃日，已知用量 4,095,458 Token。填写自己的[空白 CSV](references/daily.csv) 时，每个平台每天一行，只填写确有活动的日期。不要同时扫描和导入同一平台。

### 环境与隐私

- 使用 CSV 生成网页需要 Python 3.9+。扫描 Codex 本机记录还需要 Node.js 24。
- 渲染视频和海报需 Node.js、Chrome、playwright-core、FFmpeg 和 ffprobe。可在技能目录执行 python3 -B scripts/doctor.py 检查环境。若仅缺浏览器控制模块，可在该目录执行 npm install --no-save --no-package-lock playwright-core。
- 离线 HTML 可直接查看。按需导出请让 AI 用 scripts/publish.py 在电脑上打开成品目录。更多参数见 [SKILL.md](SKILL.md)。
- macOS 已验证本地脚本，Windows 真机和各客户端内实际调用仍需实测。更新前请备份到 skills 以外，手动安装版移出技能目录即可停用。

脚本在本机处理输入。AI 客户端可能按自己的设置同步对话或附件。请只授权需要的来源。不要把原始日志、账号目录、真实数据或成品提交到仓库，发布作品前检查提问、署名和原图。

Token 汇总可能包含缓存、自动任务、子代理和跨客户端转发请求。不同平台记录的范围不同，统计不能用于核对账单。
