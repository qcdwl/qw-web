'use strict';

const config = window.projectSite;
const find = (selector) => document.querySelector(selector);
function fill(selector, value) {
  for (const node of document.querySelectorAll(selector)) node.textContent = value;
}
function validHttps(value) {
  if (typeof value !== 'string' || /[\s\\]/.test(value) || !value.startsWith('https://')) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}
function setLink(element, value) {
  if (!validHttps(value)) return false;
  element.setAttribute('href', value);
  element.hidden = false;
  return true;
}

document.title = config.siteName;
fill('[data-site]', config.siteName);
fill('[data-product]', config.productName);
fill('[data-program]', config.programName);
const teamContact = find('[data-team-contact]');
const teamWechat = config.teamWechat?.trim();
if (teamContact && teamWechat) {
  fill('[data-team-wechat]', teamWechat);
  teamContact.hidden = false;
}
const windowsReady = setLink(find('[data-download="windows"]'), config.windowsUrl);
const macReady = setLink(find('[data-download="mac"]'), config.macUrl);
const downloadsReady = windowsReady || macReady;
find('[data-downloads]').hidden = !downloadsReady;
const guideDownload = find('[data-guide-download]');
if (guideDownload) guideDownload.hidden = !downloadsReady;
const benefit = find('[data-benefit]');
benefit.hidden = !setLink(benefit, config.benefitUrl);

if (config.inviteCode) {
  fill('#team-code', config.inviteCode);
  find('[data-invite-panel]').hidden = false;
  find('[data-copy]').addEventListener('click', async () => {
    const code = find('#team-code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      fill('[data-copy-status]', '已复制。');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      fill('[data-copy-status]', '请手动复制已选中的号码。');
    }
  });
}

if (config.miniProgramImage && /^\.\/[\w./-]+$/.test(config.miniProgramImage)) {
  const image = find('[data-mini-code]');
  image.src = config.miniProgramImage;
  image.hidden = false;
}

const { period, sourceUrl, tiers, summary, highestReward } = config.campaign;
if (period && tiers.length && setLink(find('[data-rule]'), sourceUrl)) {
  fill('[data-period]', period);
  fill('[data-summary]', summary);
  for (const list of document.querySelectorAll('[data-tiers]')) {
    for (const { condition, reward } of tiers) {
      const row = document.createElement('div');
      const label = document.createElement('dt');
      const amount = document.createElement('dd');
      label.textContent = condition;
      amount.textContent = reward;
      row.append(label, amount);
      list.append(row);
    }
  }
  find('[data-campaign]').hidden = false;

  const heroCampaign = find('[data-hero-campaign]');
  if (heroCampaign) {
    heroCampaign.hidden = false;
    find('[data-hero-fallback]').hidden = true;
    if (highestReward?.trim()) {
      fill('[data-highest-reward]', highestReward.trim());
      for (const headline of document.querySelectorAll('[data-hero-amount]')) headline.hidden = false;
    }
  }
}
