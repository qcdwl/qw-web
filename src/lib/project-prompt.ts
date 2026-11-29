import { getTemplateRepository } from '../config/template';
import { getHttpsUrl } from './https-url';

type ProjectInputs = {
  name: string;
  invite: string;
  h5: string;
};

export function missingProjectInputs(input: ProjectInputs): string[] {
  const h5 = input.h5.trim();
  return [
    !input.name.trim() && '网站名称',
    !/^\d+$/.test(input.invite) && '数字邀请码',
    h5 !== '' && !getHttpsUrl(h5) && '完整的 H5 HTTPS 链接',
  ].filter((issue): issue is string => Boolean(issue));
}

export function createProjectPrompt(repository: string, input: ProjectInputs): string | null {
  if (!getTemplateRepository(repository) || missingProjectInputs(input).length) return null;
  return [
    `请获取 GitHub 项目【${repository}】的完整 Astro 网站模板，先阅读 AGENTS.md、README.md 和 DESIGN.md，再直接修改现有源码。参考 https://lab.xylos.cn/ 的实际页面，沿用原有排版、布局、字体、颜色、卡片、文案结构及响应式设计，保留原有页面和功能。`,
    `网站名称：${input.name.trim()}`,
    `任推邦邀请码：${input.invite}`,
    `千问办公专属下载链接（H5领券链接）：${input.h5.trim()}`,
    '在 site.config.js 填写我提供的站名和任推邦邀请码。已提供链接时，将原始地址填入 qwenworkH5Url，让电脑端和手机端的下载、会员领取按钮统一使用它，保留全部归因参数。',
    '链接留空时保留 qwenworkH5Url 配置位置和下载按钮，按钮暂不可点击。不得使用原作者的邀请码或下载链接，不得自行生成推广链接。',
    '用 npm run check 和 npm run build 核对页面和链接，先在电脑及手机视口预览，让我确认后再发布。',
  ].join('\n\n');
}
