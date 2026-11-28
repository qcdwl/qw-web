import { identity } from '../../site.config.js';

export const enrollment = {
  miniProgram: '任推邦',
  inviteCode: identity.inviteCode,
  // 获得真实小程序码后，保存到 public 下，再填入以 / 开头的图片路径。
  qrImage: '',
};

export const campaign = {
  label: '12 月拉新活动',
  windowDays: 7,
  firstPaymentRate: 20,
  source: '依据项目方提供的 12 月活动资料整理，实际资格和结算以任推邦任务页及平台核验为准。',
  tiers: [
    { condition: '当天下载、首次注册并有效使用', amount: 10 },
    { condition: '后续累计 1 个有效使用日', amount: 15 },
    { condition: '后续累计 2 个有效使用日', amount: 30 },
    { condition: '后续累计 3 个及以上有效使用日', amount: 50 },
  ],
};

export const baseReward = campaign.tiers[0].amount;
export const maximumReward = Math.max(...campaign.tiers.map(({ amount }) => amount));

export const projectSteps = [
  { id: 'register', title: '注册任推邦', text: `微信搜索小程序「${enrollment.miniProgram}」，填写邀请码${enrollment.inviteCode ? ` ${enrollment.inviteCode}` : ''}，即可加入我们的推广团队。` },
  { id: 'apply-task', title: '申请千问办公推广任务', text: '找到千问办公任务，先看规则，再按页面指引申请。' },
  { id: 'get-links', title: '获取邀请码和专属下载链接', text: '记下自己的邀请码，并分别复制 Windows 和 macOS 链接。' },
  { id: 'claim', title: '下载千问办公并领取会员', text: '选对电脑版，登录后完成账号对应的活动任务。' },
  { id: 'make', title: '让千问办公帮你做网站', text: '准备站名和邀请码，专属下载链接审核通过后可补填。' },
  { id: 'edit', title: '修改网站', text: '复制对应指令，改完在电脑和手机上确认。' },
  { id: 'publish', title: '发布网站', text: '核对内容和链接后，按账号权限用 QwenWork Pages 发布。' },
  { id: 'start-promotion', title: '开始推广', text: '通过获准的平台，把有需求的人引导到自己的网页。' },
  { id: 'submit-link', title: '回填推广链接', text: '在其他平台发布推广文章或视频后，把作品链接回填到任推邦小程序的「千问办公」任务。回填是必填项，平台会核验，未按要求回填不计单。' },
];