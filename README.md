# @deepseek-ai/dsh-usage-monitor

DSH（DeepSeek Harness）Web 插件：监控各模型 Token 用量。

- **每日热力图**：一天一个小方块，按周均匀排列（不是一整块），可拖拽选择任意天数。
- **模型占比环图**：所选天数内，各模型 Token 占比。
- **总量卡片**：所选天数内，所有模型加在一起的总 Token 用量，并拆分输入 / 输出 / 缓存读取 / 缓存写入。

A DSH web plugin for model token usage monitoring: daily heatmap, model treemap, and total token usage for the selected day range.
<img width="1302" height="1092" alt="image" src="https://github.com/user-attachments/assets/1821bb3b-b5e6-4c77-b4c1-0867930d67fb" />

## 安装 / Install

1. 把本目录安装进 web profile：

   ```sh
   dsh plugin --profile web add file:/path/to/dsh-usage-monitor
   ```

   等价地，在 `$DSH_HOME/profiles/web/package.json` 的 `dependencies` 中加入
   `"@deepseek-ai/dsh-usage-monitor": "file:..."`，然后在 profile 目录执行 `pnpm install`。

2. 在 `$DSH_HOME/profiles/web/cordis.patch.yml` 的顶层数组插入一行：

   ```yaml
   - insert:
       - id: usage-monitor
         name: '@deepseek-ai/dsh-usage-monitor'
   ```

3. 启动：

   ```sh
   dsh web
   ```

4. 打开左下角 Settings / 设置，选择 **用量监控 / Usage monitor**。

## 数据来源 / Data source

Host 端监听 `session/event`，从以下事件中取 provider 上报的用量：

- `assistant/chunk` 的 `usage` chunk
- `assistant/message` 的最终 `usage`

同一 `(turn, step)` 的后续样本会替换前一个样本，不会重复计数。模型名来自该会话最近的 `request/header`（或 `request/context`）。数据按天、按模型聚合，并持久化到：

```text
$DSH_HOME/storages/usage-monitor.json
```

删除该文件即可在下次启动时根据当前已加载的会话重建历史。

The host half folds provider usage samples from `assistant/chunk` and `assistant/message` events, replacing an earlier sample for the same `(turn, step)`. The model comes from the latest `request/header` or `request/context`. Daily per-model aggregates are persisted to `$DSH_HOME/storages/usage-monitor.json`; delete the file to rebuild history from currently loaded sessions.

## API

插件注册 `GET /api/usage-monitor`，返回：

```json
{
  "version": 1,
  "generatedAt": 1735689600000,
  "days": {
    "2026-01-01": {
      "tokens": 12345,
      "inputTokens": 8000,
      "outputTokens": 3000,
      "cacheReadTokens": 1200,
      "cacheWriteTokens": 145,
      "samples": 7,
      "models": {
        "deepseek-chat": {
          "tokens": 12345,
          "inputTokens": 8000,
          "outputTokens": 3000,
          "cacheReadTokens": 1200,
          "cacheWriteTokens": 145,
          "samples": 7
        }
      }
    }
  }
}
```

`tokens` 始终等于 `inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens`。

## 测试 / Test

```sh
npm test
```
