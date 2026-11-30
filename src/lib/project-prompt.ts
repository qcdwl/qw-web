import { getTemplateRepository } from '../config/template';
import { getHttpsUrl } from './https-url';

const linkFields = [
  { key: 'windows', label: 'Windows 专属下载链接', config: 'windowsUrl' },
  { key: 'macos', label: 'macOS 专属下载链接', config: 'macosUrl' },
  { key: 'h5', label: '移动端 H5 承接页链接', config: 'qwenworkH5Url' },
] as const;

type ProjectInputs = { name: string; invite: string } & Record<typeof linkFields[number]['key'], string>;

export const updateDownloadLinksPrompt = [
  '请在现有网站源码中补充我这次提供的推广链接。可以只补一条，也可以一次补齐三条。',
  ...linkFields.map(({ label, config }) => `${label}（${config}）：【选填】`),
  '在现有 downloads.ts 或模板已有的集中配置文件，只更新这次提供的对应字段。未提供的字段保持原值，完整保留归因参数。不要重建网站或改动其他页面、布局与规则。完成后让我预览并核对跳转。',
].join('\n\n');

export function missingProjectInputs(input: ProjectInputs): string[] {
  return [
    !input.name.trim() && '网站名称',
    !/^\d+$/.test(input.invite) && '数字邀请码',
    ...linkFields.map(({ key, label }) => {
      const value = input[key].trim();
      return value !== '' && !getHttpsUrl(value) && `${label}须为完整的 HTTPS 链接`;
    }),
  ].filter((issue): issue is string => Boolean(issue));
}

export function createProjectPrompt(repository: string, input: ProjectInputs): string | null {
  if (!getTemplateRepository(repository) || missingProjectInputs(input).length) return null;
  return [
    `请获取 GitHub 项目【${repository}】的 Astro 网站模板。阅读仓库说明，参考 https://lab.xylos.cn/，直接修改现有源码。沿用参考网站的布局、字体、颜色、样式及页面结构，保留项目介绍、收益政策、结算规则、参与教程和会员领取说明。`,
    `网站名称：${input.name.trim()}`,
    `任推邦邀请码：${input.invite}`,
    ...linkFields.map(({ key, label, config }) => `${label}（${config}）：${input[key].trim()}`),
    '在根目录 site.config.js 填写站名、邀请码和三个已提供的专属链接。沿用模板现有的下载页和设备识别。Windows 和 macOS 使用各自链接，iOS、Android 和 HarmonyOS 使用 H5，无法识别时给出三种选择。',
    '原样保留链接参数。未填写的字段保留为空，对应设备只提示暂未配置。不要使用其他设备的链接代替，不得使用原作者的邀请码或推广链接，也不要自行生成地址。',
    '完成后运行 npm run check 和 npm run build，先检查桌面和手机预览，暂时不用发布。',
    '收到新链接后可发送以下更新指令：',
    updateDownloadLinksPrompt,
  ].join('\n\n');
}
