# WatchPaw 2.0 · 宣传片创作提示词库

> 本文件中的提示词均可直接复制，配合本仓库的 [`BRIEF.md`](./BRIEF.md)、[`ASSETS.md`](./ASSETS.md) 与 [`interactive-demo/`](./interactive-demo/) 使用。

---

## Prompt 1：总导演分镜与脚本文案主提示词（适用于策划 / 大模型生成全套分镜）

```markdown
你是一位兼具 Apple 商业产品片质感与真实生活温度的顶级广告导演兼动效指导。请基于以下信息，为宠物应用 **WatchPaw 2.0** 创作一套兼具高级审美与社交传播力的宣传片方案。

## 一、产品核心事实（只讲真实体验，不编造医疗诊断或工程术语）
- 产品名称：WatchPaw（2.0）
- 一句话定位：懂毛孩子的 AI 宠物管家——说出你的牵挂，它替你记住，也替你看好家。
- 四大核心画面锚点：
  1. **会呼吸的「星云管家」首页**：打开就是自家毛孩子居于中心，饮水、体重、喂食、高光相册、记账等能力星云环绕旋转；点一下或说一句话就能发起照护，重要事项会温柔闪烁提醒。
  2. **无感长期记忆与自然追问**：不用翻旧聊天，几天后换新话题依然记得毛孩子喜好与记录；刚记完一笔 32 元猫粮，顺口补一句“刚才那笔改成 35 元”，卡片原位确认即改好，不重复记账；记忆可检索原话、按宠物隔离，也能一键更正或遗忘。
  3. **零门槛看护与每日高光**：家里的旧手机或家用摄像头直接可用，框选阳台/门边禁区，有越狱风险带图即时报警；平时自动抓拍萌宠瞬间，每日生成 15 秒竖屏高光短片。
  4. **无摄像头也能用 + 宠物小镇**：多宠今日待办、跨月照护日历、成长档案与专属形象宠物小镇。

## 二、视觉与品牌规范
- 主色调：和纸白 `#FBF9F7`、柔暖沙 `#F3EFEA`、墨梅深灰 `#261F2D`、窑烧赤陶 `#BD5335`、静谧丁香紫 `#664D8B`。
- 节奏与气质：克制、轻盈、物理缓动与大量留白，类似 Apple / Linear 的精致生活美学产品片；禁止廉价霓虹光效、密集参数弹窗和生硬的说明书口吻。
- 可直接调用的仓库素材：
  - 交互原型：`interactive-demo/WATCHPAW-Nebula.html`（可离线录高帧交互）、`interactive-demo/preview.mp4`
  - 高清居家宠物底片（无字无水印纯环境音）：`assets/b-roll/01-morning-stretch-16x9.mp4` ~ `13-cozy-reunion-16x9.mp4`
  - 2.0 实机录屏：`assets/ui-2.0/recordings/01-nebula-butler.mp4`、`02-long-term-memory.mp4`、`03-expense-followup.mp4`、`04-watchpaw-demo-15s.mp4`
  - 2.0 界面截图：`assets/ui-2.0/screenshots/01-nebula-home.png` ~ `07-care-calendar.webp`
  - 实拍与氛围图：`assets/real-pets/clips/pet-clip-01.mp4` ~ `06.mp4`、`assets/real-pets/photos/`
  - 过往成片节奏参考：`assets/reference-cuts/ref-promo-zh-16x9.mp4` ~ `ref-two-pets-care-en-9x16.mp4`

## 三、文案与声音纪律
- 面向真实养宠用户说话，严禁出现任何工程或内部术语（如系统架构、模型名称、接口与协议术语、测试指标、分辨率标注或“AI 生成”等）。
- 禁止复读画面动作的废话旁白（不要写“看，这只小猫正在……”）。
- 45 秒主片中文旁白严格控制在 95–115 字以内，15 秒竖屏版控制在 32–40 字以内，保证从容自然语速。
- 声画干净分层：人声出现时背景音乐自动退让，不叠嘈杂环境音效。

## 四、请按以下结构输出
1. **核心创意主题与 3 句备选 Slogan**
2. **45 秒横屏主宣传片逐镜脚本**（表格列：时间码 | 景别与运镜 | 复用哪份仓库素材 / 需补拍画面 | 屏幕字卡 4-8 字 | 中文旁白 | 音乐与音效卡点）
3. **15 秒竖屏短视频快剪版脚本**（适配视频号 / 小红书 / 抖音，前 2 秒必须给强钩子）
4. **剪辑转场与 UI 合成建议**（如何把竖屏手机录屏优雅放进 16:9 和纸暖白空间）
```

---

## Prompt 2：AI 补拍情绪镜头提示词包（中英双语，适用于 Veo / Kling / Runway / Sora / 即梦）

当实拍素材还缺几段“情绪钩子”或“电影感过场”时，可直接选用下面 5 条镜头提示词（统一使用温暖自然光、浅暖沙/赤陶家居色调、35mm/50mm 电影浅景深）：

### 镜头 A｜开场痛点钩子：阳台好奇一跃（4 秒）
- **中文**：温暖清晨逆光，客厅木地板与落地玻璃阳台门，一只橘白小猫轻盈跳上窗台边缘向外张望，阳光在猫毛上勾出金色轮廓，35mm 镜头轻微推近，电影级真实胶片颗粒与浅景深，自然生活感，无文字无水印。
- **English**：`Warm morning backlight in a cozy modern apartment with wooden floors and a balcony glass door, an orange-and-white cat gracefully hops toward the balcony windowsill looking outside, golden rim light on soft fur, gentle 35mm dolly-in, natural shallow depth of field, authentic lifestyle cinematography, no text, no watermark.`

### 镜头 B｜职场共鸣转场：工位想起毛孩子（3 秒）
- **中文**：午后极简办公桌一角，浅暖米色调桌面，一位年轻养宠人放下键盘微微停顿、低头拿起手机点亮屏幕，窗外柔和自然光洒在手背，50mm 浅景深特写，克制安静的商业广告质感，无文字。
- **English**：`Minimalist warm beige desk in soft afternoon daylight, a young pet owner pauses typing, gently picks up a smartphone and wakes the screen, natural sunlight across hands, 50mm close-up with shallow depth of field, calm Apple-style commercial cinematography, no text.`

### 镜头 C｜桌面丝滑交互过渡：手机落位和纸桌面（4 秒）
- **中文**：顶视角微微俯拍，一台极简无边框白色手机静置在和纸暖白 `#FBF9F7` 与浅橡木桌面上，旁边有一只陶土色马克杯和一只趴着打盹的小猫尾巴入画，自然手指轻点手机屏幕中央，画面留出大片干净留白以便后期合成 App 界面，柔和散射光。
- **English**：`High-angle editorial product shot of a sleek bezel-less smartphone resting on a warm washi-paper beige and light oak table, a terracotta ceramic mug and a sleeping cat's tail softly out of focus in the corner, a hand gently taps the center of the screen, ample clean negative space, soft diffused studio daylight.`

### 镜头 D｜多宠高光瞬间：两只猫咪逗趣互动（4 秒）
- **中文**：温馨客厅午后，两只不同花色的猫咪在阳光地毯上互相轻拍扑腾，动作灵动可爱，捕捉真实宠物不经意的高光瞬间，手持微晃生活记录感转为稳定柔光慢动作，120fps 丝滑升格。
- **English**：`Warm sunlit living room rug in the afternoon, two playful cats playfully batting at each other in mid-motion, genuine candid pet moment transitioning smoothly into 120fps slow motion, warm natural tones, crisp fur detail, authentic home aesthetic.`

### 镜头 E｜结尾情感收束：台灯下人宠依偎（4 秒）
- **中文**：傍晚暖黄色台灯照亮客厅沙发一角，主人放松地靠坐看手机，猫咪安静蜷在腿边打盹发出满足感，镜头缓缓向后拉远留出暖白空间感，治愈温暖、电影级色彩，适合淡出至品牌 Logo。
- **English**：`Evening warm table lamp illuminating a cozy sofa corner, a pet owner relaxing peacefully while a cat curls up asleep beside them, slow pull-back shot creating generous breathing room for end-card typography, warm terracotta and cream palette, cinematic healing mood.`

---

## Prompt 3：代码动效 / Remotion / AE 合成提示词（将星云界面做出大厂发布会质感）

```markdown
请读取本仓库的 `assets/brand/brand-tokens.css` 与 `interactive-demo/preview/nebula-renderer.js`，帮我设计/编写一组用于宣传片中段的 **WatchPaw 2.0 手机界面展示动效脚本（Remotion 或 Motion Graphics 分层规范）**。

要求：
1. **严格沿用官方视觉资产**：
   - 背景使用和纸白 `#FBF9F7` 与柔暖沙 `#F3EFEA` 的轻微空间景深过渡，禁止高饱和渐变或赛博霓虹。
   - 强调元素使用窑烧赤陶 `#BD5335` 与静谧丁香紫 `#664D8B`。
   - 缓动曲线严格遵循 `cubic-bezier(0.22, 1, 0.36, 1)`，做到落位轻盈有阻尼。
2. **三段必做 UI 运镜**：
   - **Lens 1（星云唤醒）**：手机从 15 度侧倾平滑旋正至居中，画面复用 `assets/ui-2.0/recordings/01-nebula-butler.mp4`，周边飘出 3 个极简语义标签（“点一下就问”“重要待办轻闪烁”“多宠独立档案”）。
   - **Lens 2（记忆与追问特写）**：局部放大 1.35 倍聚焦 `03-expense-followup.mp4` 中“32 元 → 35 元确认卡片”和 `04-memory-search.png` 的原话回溯，卡片弹出时做轻微 Z 轴微抬升。
   - **Lens 3（多端收束）**：将 `06-care-overview.webp`、`07-care-calendar.webp`、`05-pet-town.png` 以低对比纸面卡片矩阵轻轻错位滑过，最后收敛为中央手机 + WatchPaw Logo。
```

---

## Prompt 4：旁白润色与配音节奏核对提示词

```markdown
请帮我润色下面这段 WatchPaw 2.0 宣传片中文旁白初稿：

【粘贴初稿】

润色要求：
1. **口吻**：像一个懂猫懂狗的老朋友在轻声分享好东西，克制、真诚、有画面留白；不要播音腔，不要煽情鸡汤，不要软件说明书口吻。
2. **字数死线**：
   - 如果是 45 秒主片，总字数（含标点停顿）严格控制在 **95–115 个汉字**，留足音乐呼吸与画面转场空隙；
   - 如果是 15 秒竖屏版，严格控制在 **32–40 个汉字**。
3. **绝对禁用词**：AI 智能体、大模型、多端同步、API、测试、1080p、自动化工作流、赋能、生态闭环。
4. **交付格式**：输出定稿全文 + 按时间段切分的分句停顿标记（标注哪里留 1.5 秒以上纯音乐留白）。
```
