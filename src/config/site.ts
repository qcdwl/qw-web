import { identity } from '../../site.config.js';

export const site = {
  name: identity.siteName,
  teamWechat: identity.teamWechat,
  logo: identity.siteName === '千问办公研究院' ? '/brand/logo-horizontal.svg' : '',
  mark: '/brand/mark.svg',
};
