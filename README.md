# PG & PP Slot Game Library
Cloudflare Pages 静态网站起始版本。

- 首页含游戏名称搜索与 PG / PP 分类筛选。
- 4 款示例游戏各自拥有独立详情页。
- 游戏目录数据位于 `data/games.json`。
- RTP、波动性、最高奖金暂标注为待核实，不编造数字。

部署时选择 Cloudflare Pages，Framework preset 选 None，Build command 留空，Build output directory 使用 `/`。
部署后把页面中的 `https://YOUR-PROJECT.pages.dev/` 替换成实际域名，并更新 sitemap.xml、robots.txt。
目前仅为示例目录，不代表 PG / PP 全部老虎机清单。
