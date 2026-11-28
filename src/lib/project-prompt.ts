import { getTemplateRepository } from '../config/template';

type ProjectInputs = {
  name: string;
  invite: string;
  windows: string;
  mac: string;
};

function isHttpsUrl(value: string): boolean {
  if (/[\s\\\u0000-\u001f\u007f]/.test(value) || !/^https:\/\/[^/]/.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}

export function missingProjectInputs(input: ProjectInputs): string[] {
  const windows = input.windows.trim();
  const mac = input.mac.trim();
  return [
    !input.name.trim() && '网站名称',
    !/^\d+$/.test(input.invite) && '数字邀请码',
    windows !== '' && !isHttpsUrl(windows) && '完整的 Windows HTTPS 链接',
    mac !== '' && !isHttpsUrl(mac) && '完整的 macOS HTTPS 链接',
  ].filter((issue): issue is string => Boolean(issue));
}

export function createProjectPrompt(repository: string, input: ProjectInputs): string | null {
  if (!getTemplateRepository(repository) || missingProjectInputs(input).length) return null;
  const pendingLink = '暂未获取专属下载链接，请预留对应的配置位置，后续我会提供链接进行替换。';
  return [
    `请按照 GitHub 项目【${repository}】制作我的推广网页。先下载完整仓库，阅读 README.md 和 DESIGN.md。按现成的 Astro 源码修改，以 DESIGN.md 和参考截图核对页面，保留原有组件、样式和已确认文案。`,
    `网站名称：${input.name.trim()}`,
    `任推邦邀请码：${input.invite}`,
    `千问办公专属 Windows 下载链接：${input.windows.trim() || pendingLink}`,
    `千问办公专属 macOS 下载链接：${input.mac.trim() || pendingLink}`,
    '在根目录的 site.config.js 修改 siteName 和 inviteCode，填写我给出的站名和邀请码。把已提供的 Windows 安装包链接填入 windowsUrl，把已提供的官网横幅链接填入 macUrl，原样保留链接及全部归因参数。沿用原有布局、配色、手机端适配和功能。',
    '保留原有下载按钮和 windowsUrl、macUrl 配置位置。没有提供真实专属推广链接的配置项保持空白，对应按钮暂不可下载。不得默认使用模板作者的推广链接，也不得自行生成推广链接。',
    '核对电脑和手机的显示效果，以及页面标题、邀请码、Windows 和 macOS 下载按钮。奖励和会员说明以任推邦任务页及千问办公官方活动为准。',
    '保存完整项目。依次执行 npm ci、npm run check 和 npm run build，用本地服务器预览 dist/，让我先检查电脑端和手机端，暂时不用发布。',
  ].join('\n\n');
}
