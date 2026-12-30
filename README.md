# AI 年度清单

从这一年用 AI 做过的事里，挑几件值得留下的，做成能翻、能玩的个人年报。

**[▶ 在线预览十套风格](https://leix198706-bot.github.io/ai-year-review/#styles)** · [双色印刷互动版](https://leix198706-bot.github.io/ai-year-review/demo-print.html) · [像素冒险互动版](https://leix198706-bot.github.io/ai-year-review/demo-pixel.html) · [安装指南](https://leix198706-bot.github.io/ai-year-review/#install)

[下载 v4.0 安装包](https://github.com/leix198706-bot/ai-year-review/releases/download/v4.0/ai-year-review-v4.0.zip) · [查看发行说明和文件校验值](https://github.com/leix198706-bot/ai-year-review/releases/tag/v4.0) · [已有旧版？看升级步骤](#upgrade)

## 风格放映厅

点封面播放动效，手机上左右滑动就能换风格。播放时可以跳转章节，也可以切换到海报。以下预览均使用虚构数据。

| 纸上造物局 | 双色印刷 | 光的档案馆 | 水墨长卷 | 像素冒险 |
|:---:|:---:|:---:|:---:|:---:|
| [![纸上造物局](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/01.webp)](https://leix198706-bot.github.io/ai-year-review/?style=1#styles) | [![双色印刷](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/02.webp)](https://leix198706-bot.github.io/ai-year-review/?style=2#styles) | [![光的档案馆](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/03.webp)](https://leix198706-bot.github.io/ai-year-review/?style=3#styles) | [![水墨长卷](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/04.webp)](https://leix198706-bot.github.io/ai-year-review/?style=4#styles) | [![像素冒险](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/05.webp)](https://leix198706-bot.github.io/ai-year-review/?style=5#styles) |

| 复古胶片 | 建筑蓝图 | 剪纸灯影 | 极简瑞士海报 | 深空航行 |
|:---:|:---:|:---:|:---:|:---:|
| [![复古胶片](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/06.webp)](https://leix198706-bot.github.io/ai-year-review/?style=6#styles) | [![建筑蓝图](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/07.webp)](https://leix198706-bot.github.io/ai-year-review/?style=7#styles) | [![剪纸灯影](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/08.webp)](https://leix198706-bot.github.io/ai-year-review/?style=8#styles) | [![极简瑞士海报](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/09.webp)](https://leix198706-bot.github.io/ai-year-review/?style=9#styles) | [![深空航行](https://raw.githubusercontent.com/leix198706-bot/ai-year-review/gh-pages/covers/10.webp)](https://leix198706-bot.github.io/ai-year-review/?style=10#styles) |

想体验完整故事，可以[翻开双色印刷版的来信](https://leix198706-bot.github.io/ai-year-review/demo-print.html)，或[进入像素冒险版的月份地图](https://leix198706-bot.github.io/ai-year-review/demo-pixel.html)。

### 离线体验

在[放映厅](https://leix198706-bot.github.io/ai-year-review/#styles)里点「下载十套动效预览页」可保存整页。也可以下载下方独立 HTML，在电脑浏览器里打开。

| 想体验什么 | 点这里下载 |
| --- | --- |
| 给同一份年报换风格，比较十套模板 | [经典工作室](https://github.com/leix198706-bot/ai-year-review/releases/download/v4.0/ai-year-review.html) |
| 翻阅月份故事、作品回忆和来信 | [双色印刷互动样例](https://github.com/leix198706-bot/ai-year-review/releases/download/v4.0/demo-print.html) |
| 点亮月份岛屿、刮开成就、打开回忆宝箱 | [像素冒险互动样例](https://github.com/leix198706-bot/ai-year-review/releases/download/v4.0/demo-pixel.html) |

## 从 GitHub 安装

### 方式一　复制给本机 AI

在能联网下载、能访问本机文件的 Codex、Claude Code 或 WorkBuddy 中，复制并发送下面整段话。

```text
请从 https://github.com/leix198706-bot/ai-year-review 安装 v4.0 的 ai-year-review。
先检查版本、代码和当前客户端的个人技能目录。下载该版本发行页中的 ai-year-review-v4.0.zip，核对 SHA256SUMS.txt，再解压到临时目录。
将含有 SKILL.md 的 ai-year-review 文件夹安装到个人技能目录。若已有同名技能，先停止并告诉我位置，不要覆盖。
安装后检查文件是否齐全，运行 scripts/doctor.py，告诉我如何开始。安装期间不读取对话内容，不另外安装依赖，不上传资料。
```

安装后重启客户端，新建对话。在 Codex 输入 `$ai-year-review`，在 Claude Code 输入 `/ai-year-review`，在 WorkBuddy 里选择「AI 年度清单」。首次使用可以直接复制下文的示例。

### 方式二　手动安装

下载 [ai-year-review-v4.0.zip](https://github.com/leix198706-bot/ai-year-review/releases/download/v4.0/ai-year-review-v4.0.zip)，解压后把里面的 `ai-year-review` 文件夹放到对应位置。

| 客户端 | 默认安装后应能找到的文件 |
| --- | --- |
| Codex | `~/.codex/skills/ai-year-review/SKILL.md` |
| Claude Code | `~/.claude/skills/ai-year-review/SKILL.md` |
| WorkBuddy | `~/.workbuddy/skills/ai-year-review/SKILL.md` |

Windows 把 `~/` 换成 `%USERPROFILE%\`，目录分隔符用 `\`。自定义目录以客户端设置为准。文件夹内应同时包含 `SKILL.md`、`agents`、`assets`、`scripts`、`references` 和 `examples`。若出现两层同名目录，移动包含 `SKILL.md` 的内层文件夹。

### 方式三　使用 Git

已有 Git 的用户可以在 macOS 或 Linux 终端运行下面的命令。以 Codex 首次安装为例，其他客户端请替换目标目录。

```sh
git clone --depth 1 --branch v4.0 https://github.com/leix198706-bot/ai-year-review.git "$HOME/.codex/skills/ai-year-review"
```

<a id="upgrade"></a>

### 从 v3.x 升级或重装

1. 退出正在使用该技能的客户端。把原来的 `ai-year-review` 文件夹完整移到技能目录以外备份，保留自己改过的文件和旧年报。
2. 用上面的任一方式安装 v4.0，避免把新旧脚本混在一起。技能调用名仍是 `ai-year-review`。
3. 重启并新建对话。检查显示名「AI 年度清单」，确认技能目录中有 `scripts/full.py`、`assets/print.html` 和 `assets/pixel.html`。需要回退时，将新版移出技能目录，再把备份放回原位。

## 做第一份年报

下面以 Codex 为例。如果只想看用量，第一步就够了。想加入自己的作品和来信，再继续第二步。

### 1. 先看数字

```text
用 $ai-year-review 做今年的 AI 年度清单。只统计本机 Codex 的使用量和活跃日，先告诉我记录覆盖的日期、每月用量和缺失情况。用双色印刷生成只含汇总数据的分享版。不要摘录聊天内容，不要上传。
```

也可以指定 Claude Code、WorkBuddy，或要求合并多个来源。多平台同一天只计一个活跃日。其他设备的记录不会自动出现。豆包等补充记录可以按[日汇总表](references/daily.csv)导入。当前支持的 CSV 平台标识见[统计口径](references/sources.md)。

### 2. 做一份留给自己的回忆

```text
复用刚才的统计，另做一份私人互动年报。我允许你从今年本机的 Codex 用户短消息中找线索。请先按月份列出几件有日期或作品依据的事，等我选好再写。没有记录的地方不要编。不要上传或公开。
```

选好事件后，附上两三张作品图，补一句「那时为什么想做这件事」。不希望读取对话时，可直接指定“只用我提供的图片和文字”。已授权的消息样本和用户选定的作品可用于组织回忆，来信由调用技能的 AI 根据材料撰写。只有汇总数字时不会凭空生成个人经历。

```text
把我选中的经历和这几张作品图做成私人互动年报。用像素冒险模板，保留作品原图比例。把“AI 眼中的我”和“给我的一封信”先发给我看，确认后再生成离线网页。
```

### 3. 选模板，保存成品

| 想做的年报 | 可选模板和输出 |
| --- | --- |
| 随时换风格 | 经典工作室提供纸上造物局、双色印刷、光的档案馆、水墨长卷、像素冒险、复古胶片、建筑蓝图、剪纸灯影、极简瑞士海报、深空航行 |
| 深度互动 | 双色印刷或像素冒险。按资料生成月份回顾、竞猜、成就、回忆、作品和来信等章节。两种模板的玩法不同 |
| 只分享统计 | 双色印刷或像素冒险。单独生成汇总文件，不包含私人原话、作品、声音和来信 |

```text
沿用已确认的年报，导出 9:16 竖屏 MP4 和 PNG 海报，同时保留完整互动 HTML。放在新的成品目录，告诉我文件位置，不要发布。
```

- 打开 `index.html` 可以互动。深度互动版的 MP4 为静音自动演示，按钮、刮奖等操作只在网页中生效。像素冒险还支持导出精选片段。
- 经典工作室里的同名模板用来换视觉风格。想体验月份岛屿等玩法，请明确说“像素冒险互动版”。具体章节取决于可用记录。
- 分享前检查数字是否会透露个人习惯。需要公开时使用单独生成的汇总文件，不要发送整个项目目录。私人网页可能内嵌作品、引文和音频，即使未翻到对应页也能从文件中读取。

## 环境检查与常见问题

- 读取日表和制作汇总网页需要 Python 3.9+。采集 Codex 本机记录还需 Node.js 24+。导出视频和海报需 Node.js、Chrome、Playwright 浏览器控制模块、FFmpeg 和 ffprobe。
- 在安装后的技能目录运行 `python3 -B scripts/doctor.py` 检查环境。缺少导出依赖时，可以先制作 HTML。Windows 如使用 Python 启动器，请把 `python3` 换成 `py -3`。
- 找不到技能时，检查安装位置、同名嵌套目录和客户端是否已重启。已有统计项目可直接复用，二次生成请指定新的输出目录。
- 活跃日按北京时间计算。未记录用量的日期与零用量分开处理。Token 可能包含缓存、自动任务和子代理调用，不能用来核对账单。
- 脚本在本机处理输入。客户端可能按自身设置同步对话和附件。仅授权需要的来源。macOS 上已用样例验证脚本和网页，Windows 与不同客户端的实际调用环境可能有差异。

<details>
<summary>用虚构数据在终端试跑，无需读取个人记录</summary>

在技能根目录执行。下面用的是示例年份，输出目录需尚不存在。第一条命令使用随包附带的日汇总表和示例作品。第三条命令中的私人输入也是虚构样例。

```sh
python3 -B -X utf8 scripts/year.py 2026 ../demo-2026 --through 2026-11-30 --csv examples/daily.csv --story examples/story.json --mode stats
python3 -B -X utf8 scripts/full.py 2026 ../demo-2026 --audience share --style print --out ../demo-2026/summary
python3 -B -X utf8 scripts/full.py 2026 ../demo-2026 --audience private --allow-private --style pixel --profile examples/profile.json --story examples/story.json --out ../demo-2026/pixel
```

打开 `../demo-2026/summary/index.html` 或 `../demo-2026/pixel/index.html`。示例有 65 个活跃日，已知用量为 4,095,458 Token。

</details>

[完整调用说明](SKILL.md) · [作品素材格式](references/story.md) · [互动编选](references/interactive.md) · [月份互动设计](references/adventure.md)
