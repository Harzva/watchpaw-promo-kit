# WATCHPAW 宠物管家星云

打开 [单文件体验](WATCHPAW-Nebula.html)，点亮一个照护图标，试着修改问题，再点另一个。原稿替换必须经确认。打开“查看全部照护问题”可搜“体重”。[14 秒录屏](preview.mp4) 演示了从点亮到编辑。

这是一个本地样例。小猫名字“糯米”为虚构。示例不登录、不请求网络、不保存资料、不发送。已测试的是浏览器预览，未改动 WATCHPAW 工程，没有在手机安装。源文件在 preview 目录，单文件由同一份源码内联生成。

## 来源和修改记录

- 绘制来自 [Mika 0.1.53 中的 F 原型](https://github.com/wangzan101/Mika/blob/4ae8751b440686ed470c4bac8e496531c2f8cc5c/docs/design/prototypes/2026-11-30-empty-chat-nebula.html#L193-L349)，作者 wangzan101，Apache-2.0。保留 [原许可](licenses/LICENSE) 与 [声明](licenses/NOTICE)。经过 UI-KB 1.7.1 的 assets/app-nebula/nebula-renderer.js 适配，参照 We Media 管家中的 public/views/ceo-nebula.js。此次增加小猫中心区域的节点避让、窄屏缩放、照护主题、触摸与键盘选择和草稿保护。
- WATCHPAW 工程内 app/public/favicon.png 提供品牌标识，app/src/components/VirtualPetCompanion.tsx 中 PetIllustration 提供小猫形象。题目来自 backend/src/services/pet-butler-question-bank.json，共 22 类、110 个中英配对的问题。主视图只展示 12 个主题，中文预览中可以搜索全部中文问题。正式接入按当前 App 语言取词。
- 照护图标由工程已有的 lucide-react 0.562.0 导出，见 [Lucide 许可](licenses/LUCIDE-LICENSE)。WATCHPAW 的品牌、形象、题库和私有应用源码继续按原授权使用。此交互样例供 WatchPaw 2.0 体验与宣传演示使用。
- 参考实现与目标版本解耦。正式接入要复用原管家受控草稿与组件生命周期。手机键盘、切宠物、附图、中英切换和原发送动作仍需在 App 内验收。
