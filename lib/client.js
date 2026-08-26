(function installStyles() {
  if (typeof document === 'undefined') return
  if (document.querySelector('style[data-plugin="dsh-usage-monitor"]')) return
  const style = document.createElement('style')
  style.setAttribute('data-plugin', 'dsh-usage-monitor')
  style.textContent = `
.dsum-root{display:flex;flex-direction:column;gap:16px;min-width:0;color:var(--dsw-alias-label-primary,#16191d);font-size:13px}
.dsum-topline{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.dsum-presets{display:flex;flex-wrap:wrap;gap:6px}
.dsum-chip{appearance:none;border:1px solid var(--dsw-alias-border-l2,#d7dbe0);background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-secondary,#5f6672);padding:5px 10px;border-radius:999px;font-size:12px;line-height:16px;cursor:pointer}
.dsum-chip:hover{border-color:var(--dsw-alias-state-business-primary,#3964fe);color:var(--dsw-alias-state-business-primary,#3964fe)}
.dsum-chip[data-active=true]{background:var(--dsw-alias-state-business-primary,#3964fe);border-color:var(--dsw-alias-state-business-primary,#3964fe);color:#fff}
.dsum-dates{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-secondary,#5f6672);font-size:12px}
.dsum-date{background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dsw-alias-border-l2,#d7dbe0);color:var(--dsw-alias-label-primary,#16191d);border-radius:6px;padding:4px 8px;font-size:12px}
.dsum-hint{color:var(--dsw-alias-label-tertiary,#8a919b);font-size:12px;line-height:18px}
.dsum-total-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.dsum-card{min-width:0;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1,#e4e7eb);background:var(--dsw-alias-bg-layer-1,#fff);border-radius:10px;padding:10px}
.dsum-card-primary{border-color:var(--dsw-alias-state-business-primary,#3964fe);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#3964fe) 32%,transparent);background:var(--dsw-alias-bg-layer-1,#fff);background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#3964fe) 6%,var(--dsw-alias-bg-layer-1,#fff))}
.dsum-card-label{color:var(--dsw-alias-label-secondary,#5f6672);font-size:11px;line-height:15px;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsum-card-value{font-size:16px;line-height:20px;font-weight:650;letter-spacing:-.01em;white-space:nowrap}
.dsum-card-primary .dsum-card-value{color:var(--dsw-alias-state-business-primary,#3964fe);font-size:18px}
.dsum-card-sub{color:var(--dsw-alias-label-tertiary,#8a919b);font-size:10px;line-height:14px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsum-panels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
.dsum-panel{min-width:0;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1,#e4e7eb);background:var(--dsw-alias-bg-layer-1,#fff);border-radius:10px;padding:14px}
.dsum-panel-title{font-size:13px;font-weight:600;line-height:20px;margin:0 0 6px}
.dsum-panel-desc{color:var(--dsw-alias-label-tertiary,#8a919b);font-size:12px;line-height:18px;margin:0 0 12px}
.dsum-heat-scroll{overflow-x:auto;padding-bottom:6px}
.dsum-heat-inner{display:inline-flex;gap:8px;min-width:min-content;margin:0 auto}
.dsum-weekdays{display:grid;grid-template-rows:repeat(7,22px);row-gap:5px;width:32px;flex:0 0 auto;padding-top:22px}
.dsum-weekday{font-size:11px;line-height:22px;color:var(--dsw-alias-label-tertiary,#8a919b);text-align:right;padding-right:3px}
.dsum-heat-gridbox{min-width:0}
.dsum-months{display:grid;column-gap:5px;height:22px;margin-bottom:5px}
.dsum-month{font-size:11px;line-height:20px;color:var(--dsw-alias-label-tertiary,#8a919b);white-space:nowrap;overflow:visible;transform:translateX(-2px)}
.dsum-grid{display:grid;column-gap:5px;row-gap:5px;grid-template-rows:repeat(7,22px);width:max-content;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.dsum-cell{width:22px;height:22px;border-radius:4px;box-sizing:border-box;background:#e9edf2;cursor:pointer;position:relative}
.dsum-cell[data-outside=true]{opacity:.32}
.dsum-cell[data-selected=true]{outline:1.5px solid var(--dsw-alias-state-business-primary,#3964fe);outline-offset:1px;border-radius:3px}
.dsum-cell[data-today=true]{box-shadow:inset 0 0 0 1px var(--dsw-alias-label-tertiary,#8a919b)}
.dsum-cell:hover{filter:brightness(.94)}
.dsum-legend{display:flex;align-items:center;gap:6px;margin-top:10px;color:var(--dsw-alias-label-tertiary,#8a919b);font-size:11px}
.dsum-swatch{width:12px;height:12px;border-radius:3px;border:1px solid rgba(0,0,0,.06)}
.dsum-pie{width:100%;height:auto;display:block;max-width:300px;margin:0 auto}
.dsum-model-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:6px 12px;margin-top:10px}
.dsum-model-row{display:flex;align-items:center;gap:7px;min-width:0;font-size:12px;line-height:16px}
.dsum-model-dot{width:9px;height:9px;border-radius:3px;flex:0 0 auto}
.dsum-model-name{color:var(--dsw-alias-label-secondary,#5f6672);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.dsum-model-tokens{margin-left:auto;color:var(--dsw-alias-label-primary,#16191d);white-space:nowrap}
.dsum-loading,.dsum-error,.dsum-empty{display:flex;align-items:center;justify-content:center;gap:8px;min-height:180px;color:var(--dsw-alias-label-secondary,#5f6672);font-size:13px}
.dsum-error{flex-direction:column}
.dsum-retry{appearance:none;border:1px solid var(--dsw-alias-border-l2,#d7dbe0);background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#16191d);padding:5px 12px;border-radius:999px;font-size:12px;cursor:pointer}
.dsum-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}
@media (max-width:1200px){.dsum-total-grid{grid-template-columns:repeat(3,minmax(120px,1fr))}.dsum-card-primary{grid-column:span 3}.dsum-panels{grid-template-columns:1fr}}
@media (max-width:640px){.dsum-total-grid{grid-template-columns:repeat(2,minmax(100px,1fr))}.dsum-card-primary{grid-column:span 2}}
`
  document.head.appendChild(style)
})()

window.__ModuleLoader__.load({
  id: '@deepseek-ai/dsh-usage-monitor',
  factory: function (require) {
    var module = { exports: {} }
    var exports = module.exports
    var React = require('react')

    var NS = 'usageMonitor'

    var en = {
      nav: 'Usage monitor',
      title: 'Model token usage',
      subtitle: 'Every day is one square. Drag on the heatmap to select any range; the total covers every model in that range.',
      totalLabel: 'All models · total tokens',
      inputLabel: 'Input tokens',
      outputLabel: 'Output tokens',
      cacheReadLabel: 'Cache read',
      cacheWriteLabel: 'Cache write',
      modelsLabel: 'Models',
      activeDaysLabel: 'Active days',
      samplesLabel: 'Usage samples',
      selectedDays: '{n} days selected',
      heatmapTitle: 'Daily token heatmap',
      heatmapDesc: 'One square per day, arranged evenly by week.',
      treemapTitle: 'Model token pie chart',
      treemapDesc: 'Token share by model over the selected range.',
      preset7: '7d',
      preset14: '14d',
      preset30: '30d',
      preset90: '90d',
      preset180: '180d',
      preset365: '1y',
      startDate: 'Start',
      endDate: 'End',
      loading: 'Loading usage history…',
      errorPrefix: 'Could not load usage history:',
      retry: 'Retry',
      empty: 'No usage recorded yet. Start a session and tokens will appear here.',
      less: 'Less',
      more: 'More',
      unknownModel: 'unknown',
      otherModel: 'Other',
      month1: 'Jan',
      month2: 'Feb',
      month3: 'Mar',
      month4: 'Apr',
      month5: 'May',
      month6: 'Jun',
      month7: 'Jul',
      month8: 'Aug',
      month9: 'Sep',
      month10: 'Oct',
      month11: 'Nov',
      month12: 'Dec',
      weekdayLabels: ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'],
      totalSub: 'Input + output + cache read + cache write',
      activeDaysSub: 'Days with at least one usage sample',
      tokensUnit: 'tokens',
      modelsUnit: 'models',
    }

    var zh = {
      nav: '用量监控',
      title: '模型 Token 用量',
      subtitle: '每一天是一个小方块。在热力图上拖拽即可选择任意天数；总用量覆盖所选范围内的全部模型。',
      totalLabel: '全部模型 · 总 Token 用量',
      inputLabel: '输入 Token',
      outputLabel: '输出 Token',
      cacheReadLabel: '缓存读取',
      cacheWriteLabel: '缓存写入',
      modelsLabel: '模型数',
      activeDaysLabel: '活跃天数',
      samplesLabel: '用量样本',
      selectedDays: '已选 {n} 天',
      heatmapTitle: '每日 Token 热力图',
      heatmapDesc: '一天一个小方块，按周均匀排列。',
      treemapTitle: '模型 Token 饼图',
      treemapDesc: '所选范围内各模型的 Token 占比。',
      preset7: '7天',
      preset14: '14天',
      preset30: '30天',
      preset90: '90天',
      preset180: '180天',
      preset365: '1年',
      startDate: '开始',
      endDate: '结束',
      loading: '正在加载用量历史…',
      errorPrefix: '无法加载用量历史：',
      retry: '重试',
      empty: '暂无用量记录。开始一个会话后，Token 会显示在这里。',
      less: '少',
      more: '多',
      unknownModel: '未知模型',
      otherModel: '其他',
      month1: '1月',
      month2: '2月',
      month3: '3月',
      month4: '4月',
      month5: '5月',
      month6: '6月',
      month7: '7月',
      month8: '8月',
      month9: '9月',
      month10: '10月',
      month11: '11月',
      month12: '12月',
      weekdayLabels: ['一', '', '三', '', '五', '', '日'],
      totalSub: '输入 + 输出 + 缓存读取 + 缓存写入',
      activeDaysSub: '至少产生一次用量样本的天数',
      tokensUnit: 'Token',
      modelsUnit: '个模型',
    }

    // ---------- shared helpers ----------

    function pad2(value) { return String(value).padStart(2, '0') }

    function dateToKey(date) {
      return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate())
    }

    function dateFromKey(key) {
      var parts = String(key).split('-')
      return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
    }

    function startOfDay(date) {
      return new Date(date.getFullYear(), date.getMonth(), date.getDate())
    }

    function addDays(date, days) {
      return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
    }

    function dayDiff(from, to) {
      var a = startOfDay(from)
      var b = startOfDay(to)
      return Math.round((b.getTime() - a.getTime()) / 86400000)
    }

    function clampDate(date, min, max) {
      var t = date.getTime()
      if (t < min.getTime()) return min
      if (t > max.getTime()) return max
      return date
    }

    function formatInteger(value) {
      try { return new Intl.NumberFormat(undefined).format(Math.round(value)) } catch (_) { return String(Math.round(value)) }
    }

    function formatCompact(value) {
      if (!Number.isFinite(value)) return '0'
      if (value >= 1e9) return trim1(value / 1e9) + 'B'
      if (value >= 1e6) return trim1(value / 1e6) + 'M'
      if (value >= 1e3) return trim1(value / 1e3) + 'K'
      return String(Math.round(value))
      function trim1(n) {
        return String(Math.round(n * 10) / 10)
      }
    }

    function monthLabel(date, t) {
      return t('month' + (date.getMonth() + 1))
    }

    // ---------- range aggregation ----------

    function zeroRange() {
      return {
        tokens: 0,
        inputTokens: 0,
        outputTokens: 0,
        cacheReadTokens: 0,
        cacheWriteTokens: 0,
        samples: 0,
        activeDays: 0,
        models: {},
      }
    }

    function rangeStats(days, start, end) {
      var result = zeroRange()
      var cursor = startOfDay(start)
      var last = startOfDay(end)
      while (cursor.getTime() <= last.getTime()) {
        var key = dateToKey(cursor)
        var day = days[key]
        if (day) {
          result.tokens += Number(day.tokens) || 0
          result.inputTokens += Number(day.inputTokens) || 0
          result.outputTokens += Number(day.outputTokens) || 0
          result.cacheReadTokens += Number(day.cacheReadTokens) || 0
          result.cacheWriteTokens += Number(day.cacheWriteTokens) || 0
          result.samples += Number(day.samples) || 0
          if ((Number(day.tokens) || 0) > 0) result.activeDays += 1
          var models = day.models || {}
          Object.keys(models).forEach(function (model) {
            var entry = result.models[model] || (result.models[model] = { tokens: 0, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, samples: 0 })
            entry.tokens += Number(models[model].tokens) || 0
            entry.inputTokens += Number(models[model].inputTokens) || 0
            entry.outputTokens += Number(models[model].outputTokens) || 0
            entry.cacheReadTokens += Number(models[model].cacheReadTokens) || 0
            entry.cacheWriteTokens += Number(models[model].cacheWriteTokens) || 0
            entry.samples += Number(models[model].samples) || 0
          })
        }
        cursor = addDays(cursor, 1)
      }
      return result
    }

    // ---------- heatmap layout ----------

    function buildHeatmap(start, end, t) {
      var dayIndex = (startOfDay(start).getDay() + 6) % 7
      var gridStart = addDays(start, -dayIndex)
      var span = dayDiff(gridStart, end) + 1
      var weeks = Math.max(1, Math.ceil(span / 7))
      var gridEnd = addDays(gridStart, weeks * 7 - 1)
      var columns = []
      for (var week = 0; week < weeks; week += 1) {
        var days = []
        var label = ''
        for (var row = 0; row < 7; row += 1) {
          var date = addDays(gridStart, week * 7 + row)
          days.push(date)
          if (date.getDate() === 1) label = monthLabel(date, t)
        }
        columns.push({ days: days, label: label })
      }
      return { columns: columns, gridStart: gridStart, gridEnd: gridEnd }
    }

    function heatColor(tokens, max) {
      if (tokens <= 0 || max <= 0) return '#e9edf2'
      var ratio = tokens / max
      if (ratio < 0.2) return '#dbe6ff'
      if (ratio < 0.4) return '#b8cfff'
      if (ratio < 0.6) return '#7ea5ff'
      if (ratio < 0.8) return '#4a76fb'
      return '#2952d9'
    }

    function cellTitle(date, tokens, t) {
      return dateToKey(date) + ' · ' + formatInteger(tokens) + ' ' + t('tokensUnit')
    }

    // ---------- pie chart helpers ----------

    var CHART_COLORS = ['#3964fe', '#0fa3b1', '#f2a93b', '#e4573d', '#7b6cf6', '#2a9d8f', '#d45d9f', '#7f8c8d', '#5b8def', '#e9c46a', '#4c956c', '#bc6c25']

    function pieItems(stats, t) {
      var models = Object.keys(stats.models).map(function (model) {
        var entry = stats.models[model]
        return { label: model === 'unknown' ? t('unknownModel') : model, value: entry.tokens }
      }).filter(function (item) { return item.value > 0 }).sort(function (a, b) { return b.value - a.value })

      if (models.length <= 9) return { chartItems: models, legendItems: models }

      var top = models.slice(0, 8)
      var rest = models.slice(8)
      var restValue = rest.reduce(function (sum, item) { return sum + item.value }, 0)
      var chartItems = top.concat([{ label: t('otherModel'), value: restValue }])
      return { chartItems: chartItems, legendItems: models }
    }

    function polarToCartesian(cx, cy, radius, angle) {
      return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) }
    }

    function describeDonutSlice(cx, cy, outer, inner, start, end) {
      var large = end - start > Math.PI ? 1 : 0
      var outerStart = polarToCartesian(cx, cy, outer, start)
      var outerEnd = polarToCartesian(cx, cy, outer, end)
      var innerEnd = polarToCartesian(cx, cy, inner, end)
      var innerStart = polarToCartesian(cx, cy, inner, start)
      return 'M ' + outerStart.x + ' ' + outerStart.y +
        ' A ' + outer + ' ' + outer + ' 0 ' + large + ' 1 ' + outerEnd.x + ' ' + outerEnd.y +
        ' L ' + innerEnd.x + ' ' + innerEnd.y +
        ' A ' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + innerStart.x + ' ' + innerStart.y + ' Z'
    }

    // ---------- React components ----------

    var inject = ['slots', 'locale']

    function SummaryCard(props) {
      return React.createElement('div', { className: 'dsum-card' + (props.primary ? ' dsum-card-primary' : '') },
        React.createElement('div', { className: 'dsum-card-label' }, props.label),
        React.createElement('div', { className: 'dsum-card-value', title: props.title || undefined }, props.value),
        React.createElement('div', { className: 'dsum-card-sub', title: props.subtitle || undefined }, props.subtitle || '')
      )
    }

    function Heatmap(props) {
      var days = props.days || {}
      var start = props.start
      var end = props.end
      var selectionStart = props.selectionStart || start
      var selectionEnd = props.selectionEnd || end
      var t = props.t

      var layout = buildHeatmap(start, end, t)
      var visibleDays = layout.columns.reduce(function (list, column) { return list.concat(column.days) }, [])
      var max = 0
      visibleDays.forEach(function (date) {
        var day = days[dateToKey(date)]
        if (day && (Number(day.tokens) || 0) > max) max = Number(day.tokens) || 0
      })

      var dragAnchor = React.useRef(null)
      var dragCurrent = React.useRef(null)
      var didDrag = React.useRef(false)
      var select = function (anchor, date) {
        var earlier = anchor.getTime() <= date.getTime() ? anchor : date
        var later = earlier === anchor ? date : anchor
        var first = clampDate(startOfDay(earlier), layout.gridStart, layout.gridEnd)
        var last = clampDate(startOfDay(later), layout.gridStart, layout.gridEnd)
        props.onSelect(first, last)
      }
      var commitDrag = function () {
        if (!dragAnchor.current) return
        select(dragAnchor.current, dragCurrent.current || dragAnchor.current)
        dragAnchor.current = null
        dragCurrent.current = null
      }
      var beginDrag = function (event, date) {
        event.preventDefault()
        dragAnchor.current = date
        dragCurrent.current = date
        didDrag.current = false
      }
      var continueDrag = function (date) {
        if (!dragAnchor.current) return
        dragCurrent.current = date
        if (dateToKey(date) !== dateToKey(dragAnchor.current)) didDrag.current = true
      }
      var endDrag = function () { commitDrag() }
      React.useEffect(function () {
        function onWindowMouseUp() { commitDrag() }
        window.addEventListener('mouseup', onWindowMouseUp)
        return function () { window.removeEventListener('mouseup', onWindowMouseUp) }
      })

      var cell = function (date) {
        var key = dateToKey(date)
        var tokens = (days[key] && Number(days[key].tokens)) || 0
        var inside = date >= selectionStart && date <= selectionEnd
        var selected = inside
        var isToday = dateToKey(date) === dateToKey(new Date())
        return React.createElement('div', {
          key: key,
          className: 'dsum-cell',
          role: 'button',
          tabIndex: 0,
          'aria-label': cellTitle(date, tokens, t),
          title: cellTitle(date, tokens, t),
          'data-selected': selected ? 'true' : 'false',
          'data-today': isToday ? 'true' : 'false',
          'data-outside': selected ? 'false' : 'true',
          style: { background: heatColor(tokens, max) },
          onMouseDown: function (event) { beginDrag(event, date) },
          onMouseEnter: function () { continueDrag(date) },
          onMouseUp: endDrag,
          onClick: function () {
            if (didDrag.current) {
              didDrag.current = false
              return
            }
            select(date, date)
          },
          onKeyDown: function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              select(date, date)
            }
          },
        })
      }

      var monthRow = layout.columns.map(function (column, index) {
        return React.createElement('div', { key: 'month-' + index, className: 'dsum-month' }, column.label || '')
      })

      var weekdayLabels = t('weekdayLabels')

      return React.createElement('div', { className: 'dsum-heat-scroll' },
        React.createElement('div', { className: 'dsum-heat-inner' },
          React.createElement('div', { className: 'dsum-weekdays', 'aria-hidden': 'true' },
            weekdayLabels.map(function (label, index) {
              return React.createElement('div', { key: 'weekday-' + index, className: 'dsum-weekday' }, label)
            })
          ),
          React.createElement('div', { className: 'dsum-heat-gridbox' },
            React.createElement('div', {
              className: 'dsum-months',
              style: { gridTemplateColumns: 'repeat(' + layout.columns.length + ',22px)' },
              'aria-hidden': 'true',
            }, monthRow),
            React.createElement('div', {
              className: 'dsum-grid',
              role: 'grid',
              'aria-label': t('heatmapTitle'),
              style: { gridTemplateColumns: 'repeat(' + layout.columns.length + ',22px)' },
              onMouseUp: endDrag,
              onMouseLeave: endDrag,
            }, visibleDays.map(cell))
          )
        )
      )
    }

    function PieChart(props) {
      var items = props.items
      var total = items.reduce(function (sum, item) { return sum + item.value }, 0)
      if (total <= 0) return React.createElement('div', { className: 'dsum-empty' }, props.t('empty'))
      var cx = 180
      var cy = 180
      var outer = 150
      var inner = 94
      var angle = -Math.PI / 2

      // 单模型时 slice = 2π，弧线起止点重合会被 SVG 规范整段省略，
      // 环图直接消失；退化为一个完整圆环。
      if (items.length === 1) {
        var only = items[0]
        return React.createElement('svg', {
          className: 'dsum-pie', viewBox: '0 0 360 360', role: 'img',
          'aria-label': props.t('treemapTitle'),
        }, React.createElement('circle', {
          cx: cx, cy: cy, r: (outer + inner) / 2,
          fill: 'none', stroke: CHART_COLORS[0], strokeWidth: outer - inner,
        },
          React.createElement('title', null, only.label + ' · ' + formatInteger(only.value) + ' ' + props.t('tokensUnit') + ' · 100%')
        ))
      }

      var nodes = items.map(function (item, index) {
        var slice = (item.value / total) * 2 * Math.PI
        var end = angle + slice
        var path = describeDonutSlice(cx, cy, outer, inner, angle, end)
        var mid = angle + slice / 2
        var labelRadius = (outer + inner) / 2
        var lx = cx + labelRadius * Math.cos(mid)
        var ly = cy + labelRadius * Math.sin(mid)
        var percent = Math.round((item.value / total) * 1000) / 10
        var showLabel = slice > 0.22
        angle = end
        return React.createElement('g', { key: item.label + '-' + index },
          React.createElement('path', {
            d: path,
            fill: CHART_COLORS[index % CHART_COLORS.length],
            stroke: 'rgba(255,255,255,.92)',
            strokeWidth: 2,
          },
            React.createElement('title', null, item.label + ' · ' + formatInteger(item.value) + ' ' + props.t('tokensUnit') + ' · ' + percent + '%')
          ),
          showLabel
            ? React.createElement('text', {
                x: lx,
                y: ly,
                textAnchor: 'middle',
                dominantBaseline: 'central',
                fill: '#ffffff',
                fontSize: 13,
                fontWeight: 600,
                style: { pointerEvents: 'none' },
              }, percent + '%')
            : null
        )
      })

      return React.createElement('svg', {
        className: 'dsum-pie',
        viewBox: '0 0 360 360',
        role: 'img',
        'aria-label': props.t('treemapTitle'),
      }, nodes)
    }

    function UsageMonitorSection(props) {
      var t = props.t || function (key) { return en[key] || key }
      var today = startOfDay(new Date())

      var _a = React.useState(30)
      var presetDays = _a[0]
      var setPresetDays = _a[1]
      var _b = React.useState(null)
      var customRange = _b[0]
      var setCustomRange = _b[1]
      var _c = React.useState(addDays(today, -29))
      var viewStart = _c[0]
      var setViewStart = _c[1]
      var _d = React.useState(today)
      var viewEnd = _d[0]
      var setViewEnd = _d[1]
      var _e = React.useState({ status: 'loading', data: null, error: '' })
      var request = _e[0]
      var setRequest = _e[1]
      var mounted = React.useRef(true)

      var load = React.useCallback(function () {
        var body = null
        try {
          // 10s 超时：挂起的请求不再让状态一直停在 loading
          body = new AbortController()
          setTimeout(function () { if (body) body.abort() }, 10000)
        } catch (err) { /* 极老环境无 AbortController 时退化为无超时 */ }
        fetch('/api/usage-monitor', body ? { cache: 'no-store', headers: { accept: 'application/json' }, signal: body.signal } : { cache: 'no-store', headers: { accept: 'application/json' } })
          .then(function (response) {
            if (!response.ok) throw new Error('HTTP ' + response.status)
            return response.json()
          })
          .then(function (payload) {
            if (!mounted.current) return
            setRequest({ status: 'ready', data: payload && typeof payload === 'object' ? payload : { days: {} }, error: '' })
          })
          .catch(function (error) {
            if (!mounted.current) return
            setRequest(function (current) {
              return { status: 'error', data: current.data, error: String(error && error.message || error) }
            })
          })
      }, [])

      React.useEffect(function () {
        mounted.current = true
        load()
        // 页面不可见（后台标签/最小化）时暂停轮询，可见时立即补一次并恢复
        var timer = null
        var startTimer = function () {
          if (timer === null) timer = setInterval(function () { if (!document.hidden) load() }, 30000)
        }
        var onVisibility = function () {
          if (document.hidden) {
            if (timer !== null) { clearInterval(timer); timer = null }
          } else {
            load()
            startTimer()
          }
        }
        startTimer()
        document.addEventListener('visibilitychange', onVisibility)
        return function () {
          mounted.current = false
          if (timer !== null) clearInterval(timer)
          document.removeEventListener('visibilitychange', onVisibility)
        }
      }, [load])

      var effectiveStart = customRange ? customRange.start : viewStart
      var effectiveEnd = customRange ? customRange.end : viewEnd
      if (effectiveStart > effectiveEnd) {
        var swap = effectiveStart
        effectiveStart = effectiveEnd
        effectiveEnd = swap
      }

      var days = request.data && request.data.days ? request.data.days : {}
      var stats = rangeStats(days, effectiveStart, effectiveEnd)
      var modelItems = Object.keys(stats.models).map(function (model) {
        return { label: model === 'unknown' ? t('unknownModel') : model, value: stats.models[model].tokens }
      }).filter(function (item) { return item.value > 0 }).sort(function (a, b) { return b.value - a.value })
      var pie = pieItems(stats, t)
      var selectedDayCount = dayDiff(effectiveStart, effectiveEnd) + 1
      var hasData = stats.tokens > 0
      var presets = [7, 14, 30, 90, 180, 365]

      // 日期输入无上限时（如手选 1970 年）热力图会生成上万 DOM 节点冻结页面；
      // 自定义跨度钳制到 MAX_SPAN_DAYS 天。
      var MAX_SPAN_DAYS = 380
      var clampSpan = function (a, b) {
        var first = a.getTime() <= b.getTime() ? a : b
        var last = first === a ? b : a
        if (dayDiff(first, last) >= MAX_SPAN_DAYS) last = addDays(first, MAX_SPAN_DAYS - 1)
        return { start: startOfDay(first), end: startOfDay(last) }
      }

      var choosePreset = function (value) {
        setPresetDays(value)
        setCustomRange(null)
        setViewStart(addDays(today, -(value - 1)))
        setViewEnd(today)
      }

      var chooseRange = function (start, end) {
        setPresetDays(0)
        setCustomRange(clampSpan(start, end))
      }

      var onStartInput = function (event) {
        var value = event.target.value
        if (!value) return
        var parsed = dateFromKey(value)
        if (Number.isNaN(parsed.getTime())) return
        var nextEnd = customRange ? customRange.end : viewEnd
        var nextStart = parsed <= nextEnd ? parsed : nextEnd
        var nextEndFinal = parsed <= nextEnd ? nextEnd : parsed
        setPresetDays(0)
        setCustomRange(clampSpan(nextStart, nextEndFinal))
        setViewStart(nextStart)
        setViewEnd(nextEndFinal)
      }

      var onEndInput = function (event) {
        var value = event.target.value
        if (!value) return
        var parsed = dateFromKey(value)
        if (Number.isNaN(parsed.getTime())) return
        var nextStart = customRange ? customRange.start : viewStart
        var nextStartFinal = nextStart <= parsed ? nextStart : parsed
        var nextEndFinal = nextStart <= parsed ? parsed : nextStart
        setPresetDays(0)
        setCustomRange(clampSpan(nextStartFinal, nextEndFinal))
        setViewStart(nextStartFinal)
        setViewEnd(nextEndFinal)
      }

      var card = function (label, value, sub, title) {
        return React.createElement(SummaryCard, {
          key: label,
          label: label,
          value: formatCompact(value),
          title: title || (formatInteger(value) + ' ' + t('tokensUnit')),
          subtitle: sub || '',
        })
      }

      var summary = [
        React.createElement(SummaryCard, {
          key: 'total',
          primary: true,
          label: t('totalLabel'),
          value: formatCompact(stats.tokens),
          title: formatInteger(stats.tokens) + ' ' + t('tokensUnit'),
          subtitle: t('selectedDays').replace('{n}', String(selectedDayCount)) + ' · ' + t('totalSub'),
        }),
        card(t('inputLabel'), stats.inputTokens, ''),
        card(t('outputLabel'), stats.outputTokens, ''),
        card(t('cacheReadLabel'), stats.cacheReadTokens, ''),
        card(t('cacheWriteLabel'), stats.cacheWriteTokens, ''),
        card(t('modelsLabel'), modelItems.length, t('activeDaysLabel') + ': ' + stats.activeDays + ' · ' + t('samplesLabel') + ': ' + stats.samples, String(modelItems.length) + ' models'),
      ]

      return React.createElement('div', { className: 'dsum-root' },
        React.createElement('h1', { className: 'dsum-sr' }, t('title')),
        React.createElement('div', { className: 'dsum-topline' },
          React.createElement('div', { className: 'dsum-presets', role: 'group', 'aria-label': t('title') },
            presets.map(function (value) {
              return React.createElement('button', {
                key: value,
                type: 'button',
                className: 'dsum-chip',
                'data-active': !customRange && presetDays === value ? 'true' : 'false',
                onClick: function () { choosePreset(value) },
              }, t('preset' + value))
            })
          ),
          React.createElement('div', { className: 'dsum-dates' },
            React.createElement('label', null, t('startDate'),
              React.createElement('input', {
                className: 'dsum-date',
                type: 'date',
                value: dateToKey(effectiveStart),
                max: dateToKey(effectiveEnd),
                onChange: onStartInput,
              })
            ),
            React.createElement('label', null, t('endDate'),
              React.createElement('input', {
                className: 'dsum-date',
                type: 'date',
                value: dateToKey(effectiveEnd),
                min: dateToKey(effectiveStart),
                onChange: onEndInput,
              })
            )
          ),
          React.createElement('span', { className: 'dsum-hint' }, t('selectedDays').replace('{n}', String(selectedDayCount)))
        ),
        React.createElement('p', { className: 'dsum-hint' }, t('subtitle')),

        request.status === 'loading' && !request.data
          ? React.createElement('div', { className: 'dsum-loading' }, t('loading'))
          : request.status === 'error' && !request.data
            ? React.createElement('div', { className: 'dsum-error' },
                React.createElement('div', null, t('errorPrefix') + ' ' + request.error),
                React.createElement('button', { type: 'button', className: 'dsum-retry', onClick: function () { setRequest({ status: 'loading', data: null, error: '' }); load() } }, t('retry'))
              )
            : React.createElement(React.Fragment, null,
                React.createElement('div', { className: 'dsum-total-grid' }, summary),
                request.status === 'error'
                  ? React.createElement('div', { className: 'dsum-hint' }, t('errorPrefix') + ' ' + request.error)
                  : null,
                React.createElement('div', { className: 'dsum-panels' },
                  React.createElement('section', { className: 'dsum-panel' },
                    React.createElement('h2', { className: 'dsum-panel-title' }, t('heatmapTitle')),
                    React.createElement('p', { className: 'dsum-panel-desc' }, t('heatmapDesc')),
                    React.createElement(Heatmap, {
                      days: days,
                      start: viewStart,
                      end: viewEnd,
                      selectionStart: effectiveStart,
                      selectionEnd: effectiveEnd,
                      t: t,
                      onSelect: chooseRange,
                    }),
                    React.createElement('div', { className: 'dsum-legend' },
                      React.createElement('span', null, t('less')),
                      ['#e9edf2', '#dbe6ff', '#b8cfff', '#7ea5ff', '#4a76fb', '#2952d9'].map(function (color) {
                        return React.createElement('span', { key: color, className: 'dsum-swatch', style: { background: color } })
                      }),
                      React.createElement('span', null, t('more'))
                    )
                  ),
                  React.createElement('section', { className: 'dsum-panel' },
                    React.createElement('h2', { className: 'dsum-panel-title' }, t('treemapTitle')),
                    React.createElement('p', { className: 'dsum-panel-desc' }, t('treemapDesc')),
                    hasData
                      ? React.createElement(React.Fragment, null,
                          React.createElement(PieChart, { items: pie.chartItems, t: t }),
                          React.createElement('div', { className: 'dsum-model-list' },
                            pie.legendItems.map(function (item, index) {
                              return React.createElement('div', { key: item.label + '-' + index, className: 'dsum-model-row' },
                                React.createElement('span', { className: 'dsum-model-dot', style: { background: CHART_COLORS[index % CHART_COLORS.length] } }),
                                React.createElement('span', { className: 'dsum-model-name', title: item.label }, item.label),
                                React.createElement('span', { className: 'dsum-model-tokens' }, formatInteger(item.value) + ' (' + Math.round((item.value / stats.tokens) * 1000) / 10 + '%)')
                              )
                            })
                          )
                        )
                      : React.createElement('div', { className: 'dsum-empty' }, t('empty'))
                  )
                )
              )
      )
    }

    function apply(ctx) {
      ctx.effect(function () {
        return ctx.locale.register(NS, { zh: zh, en: en })
      }, 'usage-monitor: locale dictionaries')

      var bind = ctx.locale.bind(NS)
      ctx.slots.inject('settings.section', function () {
        return ctx.slots.register({
          name: 'settings.section',
          id: 'usage-monitor',
          order: 100,
          label: function () { return bind('nav') },
          locale: NS,
        }, UsageMonitorSection)
      })
    }

    exports.UsageMonitorSection = UsageMonitorSection
    exports.PieChart = PieChart
    exports.apply = apply
    exports.inject = inject
    return module.exports
  }
})
