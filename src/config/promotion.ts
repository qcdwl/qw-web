import { identity } from '../../site.config.js';

export const enrollment = {
  miniProgram: '任推邦',
  inviteCode: identity.inviteCode,
  // 获得真实小程序码后，保存到 public 下，再填入以 / 开头的图片路径。
  qrImage: '',
};

export const campaign = {
  windowDays: 7,
  firstPaymentRate: 20,
  source: '按项目方提供的任务资料整理。任务是否开放、适用资格和结算以任推邦任务页及平台核验为准。',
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
  { id: 'register', title: '注册任推邦', text: `微信搜索小程序「${enrollment.miniProgram}」，填写${enrollment.inviteCode ? `邀请码 ${enrollment.inviteCode}` : '团队邀请码'}，即可加入我们的推广团队。` },
  { id: 'apply-task', title: '申请千问办公推广任务', text: '查看任务规则，添加媒体账号，分别申请 Windows、macOS 和移动端 H5 链接，提交后等待审核。' },
  { id: 'claim', title: '下载千问办公并领取会员', text: '安装电脑版并登录，完成一轮有效对话，按客户端提示操作。符合条件并通过官方校验后可领取 30 天个人基础版会员。' },
  { id: 'make', title: '让千问办公帮你做网站', text: '用免费 GitHub 模板和现成的 AI 指令制作网页。专属推广链接还在审核时，可以先做网站。' },
  { id: 'edit', title: '修改网站', text: '按需要修改站名、任推邦邀请码和文案，并检查电脑和手机的显示效果。' },
  { id: 'add-h5', title: '添加专属推广链接', text: '审核通过后，可单独或一起补填三种链接。网站会按访客设备打开对应入口。' },
  { id: 'publish', title: '发布网站', text: '核对内容和链接后，按账号权限用 QwenWork Pages 发布。' },
  { id: 'start-promotion', title: '开始推广', text: '通过获准的平台，把有需求的人引导到自己的网页。' },
  { id: 'submit-link', title: '回填推广作品链接', text: '在其他平台发布推广文章或视频后，把作品链接回填到任推邦小程序的「千问办公」任务。回填的是已发布的作品网址。平台会核验，未按要求回填可能不予结算。' },
];
