import type { AnnouncementConfig } from "@/types/announcementConfig";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 公告栏配置
 * 组件显示由 sidebarConfig 统一控制
 */
export const announcementConfig: AnnouncementConfig = withUserConfig(
	"announcement",
	{
		title: "ScophireSpace 12月更新计划", // 公告标题，填空使用 i18n 字符串 Key.announcement
		content:
			"1.2026 年终总结，很快就会开始写，争取年底前发吧（如果鸽了甚至难产了也很正常，不过我尽力\n2.OS Odysseys，讲我在一年之内从 Windows 换到 Linux 又换到 macOS 的感受杂谈，已经把 第一部分写的差不多了，敬请期待\n3.此外我还会翻一下过去在 SN 发的一些东西找找灵感，转载过去或者根据这些内容扩展\n我尽量做到都是 2000 字以上的长文，争取做高质长文博客！",
		link: {
			enable: false, // 启用链接
			text: "GitHub", // 链接文本
			url: "https://github.com", // 链接 URL
			external: true, // 外部链接
		},
	},
);
