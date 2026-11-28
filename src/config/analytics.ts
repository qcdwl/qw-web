// 填入经过核实的百度统计站点 ID 后重新构建。留空时不加载统计脚本。
const baiduSiteId: string = '';

export const analyticsId = /^[a-f\d]{32}$/i.test(baiduSiteId) ? baiduSiteId : '';
