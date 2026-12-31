# Screen & Play  ·  内容维护

正式入口为 [crystalll0.github.io/studio](https://crystalll0.github.io/studio/)。页面、简历、视频和项目数据由本目录提供。原 Playground 的 index.html 不需要修改。

## 简历访问

表单仅在浏览器内校验身份选项和联系方式格式，不上传或保存填写内容。网页刷新后需重新填写。仓库中的 PDF 和 PNG 都是公开文件，表单不能保护机密资料。

## 替换简历或视频

1. 在 [studio 文件夹](https://github.com/Crystalll0/digital-playground/tree/main/studio) 点击 Add file → Upload files。
2. 中文简历使用 `resume-zh.pdf`，英文简历使用 `resume.pdf`。两份文件独立维护，保留名称与大小写。请同时更新对应的 `cv/` 高清预览图，避免预览与下载内容不一致。在 Mac 上将两份 PDF 放到 `studio` 目录，进入该目录运行 `swift cv/render.swift`，检查两页预览图，再将更新的图片和 PDF 一起提交。当前每种语言各两页。
3. 视频请进入 [media 文件夹](https://github.com/Crystalll0/digital-playground/tree/main/studio/media) 再上传。请使用浏览器可播放的 H.264 与 AAC 格式。建议单个文件小于 25 MB。
4. 在 main 分支提交，等待 Pages 构建成功。在新标签页验证中英文两个入口。如果刚提交后看到旧版，可强制刷新或等待浏览器与 CDN 缓存更新。
5. 这是公开网站。提交前确认文件内的联系方式和项目素材适合公开。替换文件后旧版仍可能存在于提交历史。

| 位置 | 用途 |
| --- | --- |
| media/screen-play-v3.mp4 | 首页作品集，三种语言共用一个视频 |
| media/reel.mp4 | 动态设计作品集 |
| media/16.mp4 | Yellowjackets |
| media/17.mp4 | Level Up |
| media/18.mp4 | MAO GE PING |
| media/19.mp4 | Now You See Me |
| hd/16.jpg 至 hd/19.jpg | 动态作品封面图 |
| hd/ 下对应编号的 .mp4 | 首页、作品卡与精选短循环，替换完整版时请同步更新 |
| micro/coast.webp | 手势取景框里的原始风景 |
| data.js → contactInfo | 联系页的邮箱、手机号和 LinkedIn。更换号码后，请确认可用于添加微信；如需修改提示，编辑 studio.js 的 contact() |
| data.js → works | 作品名、简介、操作提示和外部体验链接 |
| data.js → experience | 关于我的个人经历 |
| data.js → outreach | 推文英文名、中文名、阅读次数、点赞数、转发次数。页面自动合计与计算单篇转发阅读比 |
| data.js → education | 教育经历 |
| studio.js → shelf() / highlights() | 首页下拉卡片顺序与光晕配色、播放精选顺序与文案 |
| studio.js | 页面布局、交互、影片时长和视频简历入口 |
| studio.css | 颜色、字号、间距和手机布局 |

原网站视频简历仍使用 Wix 的 About 播放器。它和 Demo Reel 分开维护。更换片长后需同步调整界面中的时长。

[独立入口仓库](https://github.com/Crystalll0/studio) 只包含入口、清单和服务工作线程。站点使用同一 GitHub Pages 域下的共享路径。若换为独立域名，先复制本目录的完整资源和正常版首页到独立仓库根目录，将资源改为相对路径，同步更新清单与服务工作线程，再配置域名和 HTTPS。不要在 Playground 根目录放置自定义域名文件。
