// 正式公开模板仓库上线后，填写 GitHub 仓库地址。
export const templateRepository = 'https://github.com/qcdwl/qw-web';

export function getTemplateRepository(value: string): string | null {
  return /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(value) ? value : null;
}
