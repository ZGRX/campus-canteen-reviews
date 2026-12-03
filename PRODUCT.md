# 觅食指南

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

泰安校区的同学，在日常用餐前寻找食堂窗口、了解菜品并决定吃什么。

## Product Purpose

用站长的实拍与个人用餐笔记帮助同学选餐；难以决定时可用随机选餐转盘。

## Positioning

个人维护的校园食堂指南，核心是实际探访记录与主观推荐，不是开放打分的餐厅平台。

## Operating Context

可在手机和电脑浏览。首页搜索、食堂筛选、窗口详情和随机选餐组成主要路径。访客通过邮箱提供纠错、建议和窗口线索。

## Capabilities and Constraints

- 保留搜索、筛选、窗口详情、随机选餐和邮件联系。
- 现有资料包含 4 个食堂、22 个窗口；数量由目录数据计算。
- 保留原始照片、点评、推荐指数及备案信息，不编造价格、评分或用户评价。
- React、TypeScript、Vite；通过查询参数访问详情，支持 GitHub Pages 刷新。
- 本轮打磨现有界面，不增加后台或公开互动功能。

## Brand Commitments

名称为“觅食指南”，表达亲切、直接，保留个人探店笔记的真实感。用户允许参考 KFC、麦当劳页面的食物展示与行动层级；不复制其品牌标识或虚构关联。

## Evidence on Hand

原始照片及笔记位于 `docs/life/`，目录映射位于 `src/catalogue.ts`。联系邮箱及站点说明见 `src/About.tsx`。

## Product Principles

- 让找窗口和决定吃什么足够直接。
- 清楚区分站长个人推荐与访客提供的信息。
- 先展示真实食物和记录，再提供辅助说明。
- 保持手机操作方便、文字清晰、键盘可用。
