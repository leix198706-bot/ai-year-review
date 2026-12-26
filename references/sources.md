# 数据来源与合并规则

- Codex 默认使用 CODEX_HOME 或 ~/.codex 的 sessions、archived_sessions。仅选 token_count 事件，读取 last_token_usage，排除未变化累计值和重复快照。支持 .jsonl.zst，需 Node.js 24。复用旧版统计时保留旧版口径。
- Claude Code 默认读 ~/.claude/projects，也可使用 CLAUDE_CONFIG_DIR 或传 --claude-dir 指向 projects 本身。按 assistant 的 message.id 去重，缺失时回退到 requestId。重复响应取最大用量快照，取最早时间。输入、缓存创建、缓存读取和输出各计一次。包含有记录的子代理。
- WorkBuddy 默认读 ~/.workbuddy/projects，也可使用 WORKBUDDY_HOME 或 --workbuddy-dir 指向 projects 本身。按 providerData.messageId 去重，回退到 message.id 或行 id。同条 rawUsage、usage、message.usage 总量只计一次，冲突记为异常。不能按一次用户请求去重，因为它可能调用模型多次。不把积分换算为 Token。
- Claude Code 和 WorkBuddy 仅使用有时间的有效响应或可识别的用户输入日。只有活动证据的日期不补 Token。Codex 以有用量日为准。所有时间转换为北京时间，每个平台每日一行。平台足迹的月份图形表示月内活跃天数，未记录月显示小点。
- 同一自然日全局只记一次，重叠天数为至少两个平台有记录的天数。最长连续天数按合并后的日期重新计算。多平台用量为各自可见总量之和，舍入后的分项可能与显示总数略有差异。缓存字段不全就省略缓存比例。仅有活动时改为活跃日统计。各平台本地留存可能不完整，无法证明不同客户端的转发请求是否为同一次底层计费。不要混入镜像日志。
- 平台日表为 UTF-8 CSV，列为 `platform,date,tokens,cached`，最后一列可省略。platform 仅用 codex、claude、workbuddy 或 doubao。日期如 2026-06-01，按北京时间，一行即为有活动证据的一天。未知用量留空，确认数值才填非负整数。cached 为已含在 tokens 的缓存读取量，不可另加。每个平台只用一个来源，重复平台日拒绝合并。
- 豆包工作仅验证过会话结构与日期导入。无可靠日期时不使用文件修改时间，不从聊天字数估算用量。不要读取录屏、登录信息或浏览器缓存。如果没有可用导出，让用户选择省略或提供有日期的汇总。
- 产物中“核对.json”和“平台每日.csv”供核对与复用。仅“成品”目录用于本机展示。素材与对话可能含私人信息。所有原始资料需先确认可用范围。
