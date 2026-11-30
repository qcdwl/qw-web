export const toolInstallExamples = [
  {
    id: 'hongguo',
    title: '红果电脑版',
    description: '在电脑大屏上观看短剧，享受更舒适的观看体验。',
    instruction: '千问办公，直接帮我安装 GitHub 上 yangbin1322 的项目 hongguo-player 最新版本到 D 盘，帮我配置好相关环境，并创建软件桌面快捷方式，让我可以直接打开。',
  },
  {
    id: 'file-converter',
    title: '万能文件转换工具',
    description: '处理图片、文档等常见文件格式转换，减少重复操作。',
    instruction: '千问办公，帮我从 GitHub 上下载并安装 KnifeLemon 的 Filee 文件格式转换工具，要求：安装 Windows 最新稳定版，优先使用官方安装包，不要编译源码。安装完成后设置为简体中文，并测试文件格式转换功能，确保软件能正常使用。',
  },
  {
    id: 'libretv',
    title: 'LibreTV 追剧助手',
    description: '搭建自己的网页影视播放工具，支持合法授权的影视资源。',
    instruction: `千问办公，帮我获取GitHub上开源项目 LibreSpark 的 LibreTV 最新版本部署到本地，用最简单的方式安装，让我可以直接打开使用，内置几条可用的优质播放源。

只添加我提供且有权使用的播放源。如果我还没提供，先留空并提醒我补充。`,
  },
  {
    id: 'obs',
    title: 'OBS 电脑录屏工具',
    description: '支持高清录屏、桌面录制、教程制作和视频素材采集。',
    instruction: '千问办公，帮我安装GitHub上 obsproject 的录屏软件 obs-studio 最新稳定版本安装到本地电脑 D盘，并在桌面创建软件快捷方式，安装完成后，将软件界面切换为简体中文。',
  },
] satisfies ReadonlyArray<{
  id: string;
  title: string;
  description: string;
  instruction: string | null;
}>;
