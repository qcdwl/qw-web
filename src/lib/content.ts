import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export const sections = {
  scenarios: { title: '应用场景', description: '从会议纪要、数据摘要到演示准备，拆解常见办公任务的输入、输出和人工核对步骤。' },
  tutorials: { title: '使用教程', description: '从安装前准备到核对初稿，按步骤建立可以重复使用的办公流程。' },
  prompts: { title: '提示词库', description: '按工作任务整理的可复制中文提示词。替换占位字段，就能用于自己的材料。' },
  toolkit: { title: '推广实战工具箱', description: '用千问办公整理图文、口播、页面说明、演示提纲和表格记录。每篇附操作步骤、提示词和核对清单。' },
};
export type Section = keyof typeof sections;
export type Entry = CollectionEntry<'articles'>;

export const articlePath = (entry: Entry) => `/${entry.data.type}/${entry.data.slug}/`;
export const getArticles = async () => (await getCollection('articles', ({ data }) => !data.draft && !data.demo)).sort(
  (a, b) => b.data.published.valueOf() - a.data.published.valueOf() || a.id.localeCompare(b.id),
);
export const dateText = (date: Date) => date.toISOString().slice(0, 10);

