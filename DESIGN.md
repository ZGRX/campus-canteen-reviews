---
name: 觅食指南
description: 温暖直接的校园食堂实拍与个人用餐笔记
colors:
  accent: "#b8302b"
  accent-hover: "#962420"
  yellow: "#ffdf8b"
  background: "#fcfaf7"
  ink: "#302821"
  muted: "#72665d"
  line: "#e5ddd3"
  surface: "#ffffff"
  soft: "#f5eee6"
  focus: "#a42d28"
typography:
  display:
    fontFamily: '"PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
    fontSize: "clamp(48px, 5.4vw, 76px)"
    fontWeight: 850
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: '"PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
    fontSize: "clamp(28px, 3.2vw, 36px)"
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontSize: "21px"
    lineHeight: 1.5
  body:
    fontFamily: '"PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
    fontSize: "15px"
    lineHeight: 1.75
  label:
    fontSize: "14px"
    fontWeight: 650
rounded:
  tag: "6px"
  control: "9px"
  field: "10px"
  panel: "14px"
  feature: "16px"
spacing:
  tight: "8px"
  compact: "12px"
  control: "18px"
  section: "24px"
  wide: "28px"
  desktop-gutter: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
  search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "5px 5px 5px 14px"
  filter-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
  stall-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  hall-tag:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "6px 9px"
---

# Design System: 觅食指南

## Overview

**Creative North Star: "校园午餐菜单"**

以“校园午餐菜单”为视觉北极星：温暖、直接，让真实食物和清楚的中文先说话。暖白阅读面、可可色文字、番茄红行动区和浅黄点缀组成亲切的个人探店指南。

这是 Operate 模式：文字、筛选和链接帮助同学完成找窗口与选餐。使用系统中文字体、平面边框和实拍照片；无需装饰性字体或悬浮卡片制造层级。

**Key Characteristics:**

- 暖白、番茄红、浅黄与可可色的温暖对比。
- 原生中文字体，清楚的字重和可触达控件。
- 平面菜单式卡片，真实食物照片优先。
- 安静的状态反馈，转盘是主要动态事件。

## Colors

### Primary

番茄红（`accent`）用于主要按钮、选中筛选、重点内容背景和链接反馈；更深的番茄红（`accent-hover`）表示主要按钮悬停。

### Secondary

浅黄（`yellow`）用于搜索行动、标题强调、选餐转盘及文本选中背景，不承担小字号浅底正文。

### Neutral

暖白（`background`）是页面底色；纯白（`surface`）承载输入、卡片与面板。可可色（`ink`）用于主要文字，暖灰（`muted`）用于辅助说明，米色（`line`）分隔区域，浅米色（`soft`）承载轻量反馈。焦点红（`focus`）专用于键盘焦点。

## Typography

**Display Font / Body Font:** PingFang SC、Microsoft YaHei、system-ui、sans-serif。

字体完全来自本机系统，不加载展示字体。中文字符清楚且紧凑；标题通过尺寸与字重形成层级，正文保持足够行距。

### Hierarchy

- **Display:** 主要标题使用前述 display token；手机端尺寸为 `clamp(44px, 12vw, 62px)`。
- **Headline:** 区块标题使用 headline token；面板标题为 22px，转盘标题为 25px，手机降为 21px。
- **Title:** 窗口名称使用 title token，900px 以下为 18px，650px 以下为 17px；横向卡片使用 18px。
- **Body:** 说明正文使用 body token；辅助文字为 14px / 1.7；原始笔记行高为 1.9、最大行宽为 72ch。
- **Label:** 导航与筛选使用 label token；分类与标签使用 12px。控件继承系统字体，不采用全大写或装饰字距。

## Layout

内容容器最大宽度为 1160px，默认左右各留 32px。900px 以下边距为 20px，650px 以下为 16px，370px 以下为 12px。页面最小宽度为 300px。

桌面目录为三列，列间距 20px、行间距 24px；650px 以下为两列，间距 12px / 16px。371–420px 使用单列横向卡片，照片占 39%；370px 以下使用单列上下式卡片。详情媒体桌面为 1.4:1 双列，650px 以下堆叠。按钮与筛选最小触达高度为 44px。

普通间距围绕 8、12、18、24、28px 使用，区块留白大于控件内部间距。不要把某一页的布局变成所有页面的固定模板。

## Elevation & Depth

系统不使用投影。纯白与暖白的轻微明度差、一像素米色边框、图片裁切和文本层级承担结构。交互通过颜色、下划线与焦点描边反馈。

**The Flat Menu Rule.** 卡片静止与悬停时都保持平面；悬停仅改变边框与小箭头位置。

## Shapes

标签采用小圆角，按钮采用中小圆角，卡片和面板采用温和圆角，大内容区采用更宽圆角，具体值由前述 rounded tokens 定义。转盘是主要圆形元素；不要将普通导航或筛选改为药丸形。卡片照片按容器边缘裁切，不附加异形遮罩。

## Components

### Buttons

主要按钮为红底白字，次要按钮为白底可可字、米色边框。两者内边距为 11px / 18px；主要按钮悬停变深，次要按钮悬停切换浅米底与较深边框。禁用状态透明度为 0.58。键盘焦点统一使用 3px 焦点红轮廓、4px 偏移。

### Chips

食堂筛选实际是按钮组：默认白底、细边框；选中状态红底白字，由 `aria-pressed` 表达。照片中的食堂标签使用纯白底、小圆角、12px 文字，不是可点击筛选。

### Cards / Containers

窗口卡片为白色、单像素边框、面板圆角。默认照片比例为 1.65，手机两列为 1.2，图片保持 `object-fit: cover`。正文内边距从桌面的 18px 随断点降低至 14px、13px / 12px。整张卡片是一个链接，焦点轮廓向内偏移，避免被裁切。缺失照片使用明确的“暂无窗口照片”占位，不补造图片。

### Inputs / Fields

主搜索框为白底，字段与浅黄搜索按钮组成一个整体，最小高度 56px；聚焦组以浅黄描边反馈。结果字段与选择器为白底细边框，最小高度 44px。手机输入文字升至 16px，避免系统自动放大。输入有可读标签，清空按钮保留可访问名称。

### Navigation

紧凑横向导航，桌面为 14px / 650，手机为 12px；链接最小高度 44px。当前页面与悬停状态使用番茄红及下划线。手机保留文字导航，隐藏品牌后附校区说明。“为什么没有评论区？如何参与”放在顶部品牌旁，手机端独占品牌下方一行，最小点击高度 44px；页底不重复显示。

### Random meal wheel

浅黄面板内放红黄交替的圆盘、可可色轮廓与指针。转动使用 2200ms 的 `cubic-bezier(.15,.65,.16,1)`；只在转动时禁用相关控件。结果链接展示实际窗口及其照片。开启减少动态效果时直接呈现结果。其余状态过渡为 150ms ease，卡片箭头仅移动 2px / -2px。

### Imagery provenance

所有上线食物照片均为仓库原有 `docs/life/campus-canteens-images/*.jpg`，由 `src/catalogue.ts` 映射原始 `docs/life/*.md` 笔记；首页图为 `pasted-20260624020852.jpg`。详情页继续呈现原始笔记中的实拍。未生成、购买或替换食物照片；裁切仅由 CSS 控制。

## Do's and Don'ts

### Do:

- Do 使用现有 docs/life 实拍和原始笔记，保留图片来源。
- Do 明确标注“站长推荐指数”，保持个人笔记的语气。
- Do 为链接、按钮和字段保留可见键盘焦点。
- Do 在窄屏优先保证食堂名称、窗口名称和操作清晰。

### Don't:

- Don't 用生成照片替代实际窗口与菜品记录。
- Don't 添加阴影、玻璃效果或装饰动画改变平面语言。
- Don't 把站长推荐包装为访客评分或虚构价格。
- Don't 引入西文字体主导的展示排版。
