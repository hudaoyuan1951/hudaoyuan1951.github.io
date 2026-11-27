// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="封面.html"><strong aria-hidden="true">1.</strong> 封面</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="序.html"><strong aria-hidden="true">2.</strong> 序</a></span></li><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文.html"><strong aria-hidden="true">3.</strong> 记叙文</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2005-07-5探寻烈士的足迹.html"><strong aria-hidden="true">3.1.</strong> 探寻烈士的足迹</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2011-03-25磁器古韵.html"><strong aria-hidden="true">3.2.</strong> 磁器古韵</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2012-01-23龙年春节.html"><strong aria-hidden="true">3.3.</strong> 龙年春节</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2012-01-28千里驱车，只为团圆.html"><strong aria-hidden="true">3.4.</strong> 千里驱车，只为团圆</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2012-02-11在西南医院的那些日子.html"><strong aria-hidden="true">3.5.</strong> 在西南医院的那些日子</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2012-10-3瞻仰邓小平故居.html"><strong aria-hidden="true">3.6.</strong> 瞻仰邓小平故居</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2013-10-5谒杜甫草堂记.html"><strong aria-hidden="true">3.7.</strong> 谒杜甫草堂记</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2014-07-8瞻仰伟人故居——韶山.html"><strong aria-hidden="true">3.8.</strong> 瞻仰伟人故居——韶山</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2015-10-06桂林山水一隅.html"><strong aria-hidden="true">3.9.</strong> 桂林山水一隅</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2021-04-17谒张飞墓.html"><strong aria-hidden="true">3.10.</strong> 谒张飞墓</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2024-11-08汉口江滩菊展盛景.html"><strong aria-hidden="true">3.11.</strong> 汉口江滩菊展盛景</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="记叙文/2026-02-8团聚.html"><strong aria-hidden="true">3.12.</strong> 团聚</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文.html"><strong aria-hidden="true">4.</strong> 散文</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2004-06端午怀旧.html"><strong aria-hidden="true">4.1.</strong> 端午怀旧</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2005-09-5夜色如诗.html"><strong aria-hidden="true">4.2.</strong> 夜色如诗</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2006-03-4春雪.html"><strong aria-hidden="true">4.3.</strong> 春雪</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2006-12-28冬日，美好的向往.html"><strong aria-hidden="true">4.4.</strong> 冬日，美好的向往</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2007-04-25春之韵.html"><strong aria-hidden="true">4.5.</strong> 春之韵</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2007-08-9又是桂花飘香时.html"><strong aria-hidden="true">4.6.</strong> 又是桂花飘香时</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2008-02-3山村雪韵.html"><strong aria-hidden="true">4.7.</strong> 山村雪韵</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2008-10雨落有情.html"><strong aria-hidden="true">4.8.</strong> 雨落有情</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2009-08-25故乡的小河.html"><strong aria-hidden="true">4.9.</strong> 故乡的小河</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2010-01-1元旦抒怀.html"><strong aria-hidden="true">4.10.</strong> 元旦抒怀</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2010-11冬日的小雨.html"><strong aria-hidden="true">4.11.</strong> 冬日的小雨</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2011-09我想去看海.html"><strong aria-hidden="true">4.12.</strong> 我想去看海</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2011-09-12月是故乡明.html"><strong aria-hidden="true">4.13.</strong> 月是故乡明</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2011-10-15都市里的幽静处.html"><strong aria-hidden="true">4.14.</strong> 都市里的幽静处</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2011-11-15静谧的初冬.html"><strong aria-hidden="true">4.15.</strong> 静谧的初冬</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2012-04-05清明雨.html"><strong aria-hidden="true">4.16.</strong> 清明雨</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2012-04-30寄情五月一日.html"><strong aria-hidden="true">4.17.</strong> 寄情五月一日</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2012-08-20依依满别情.html"><strong aria-hidden="true">4.18.</strong> 依依满别情</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2014-01-24小桥情缘.html"><strong aria-hidden="true">4.19.</strong> 小桥情缘</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2014-04-6母亲的精神.html"><strong aria-hidden="true">4.20.</strong> 母亲的精神</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2014-10今又重阳.html"><strong aria-hidden="true">4.21.</strong> 今又重阳</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2016-04-14人间四月天.html"><strong aria-hidden="true">4.22.</strong> 人间四月天</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2022-05-20美丽乡村的蜕变.html"><strong aria-hidden="true">4.23.</strong> 美丽乡村的蜕变</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2023-04-11悼表兄.html"><strong aria-hidden="true">4.24.</strong> 悼表兄</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2023-09-5秋日登山.html"><strong aria-hidden="true">4.25.</strong> 秋日登山</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2023-11-6初冬的记忆.html"><strong aria-hidden="true">4.26.</strong> 初冬的记忆</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2024-02-9新春寄语.html"><strong aria-hidden="true">4.27.</strong> 新春寄语</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2024-05-9武汉印象.html"><strong aria-hidden="true">4.28.</strong> 武汉印象</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2024-09-18致我最疼爱的孙女耀文.html"><strong aria-hidden="true">4.29.</strong> 致我最疼爱的孙女耀文</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2024-10-23车梦.html"><strong aria-hidden="true">4.30.</strong> 车梦</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2025-01-23老来十伴之我见.html"><strong aria-hidden="true">4.31.</strong> 老来十伴之我见</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2025-03-5感悟惊蛰.html"><strong aria-hidden="true">4.32.</strong> 感悟惊蛰</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="散文/2025-04-2飞来的横祸.html"><strong aria-hidden="true">4.33.</strong> 飞来的横祸</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌.html"><strong aria-hidden="true">5.</strong> 诗歌</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2011-12七律.html"><strong aria-hidden="true">5.1.</strong> 七律</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2012-01-23庆春节团聚.html"><strong aria-hidden="true">5.2.</strong> 庆春节团聚</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2012-01-24龙年家宴词.html"><strong aria-hidden="true">5.3.</strong> 龙年家宴词</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2012-06-16玉女登太空.html"><strong aria-hidden="true">5.4.</strong> 玉女登太空</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2012-08-31月半祭母.html"><strong aria-hidden="true">5.5.</strong> 月半祭母</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2013-04-26一个漂亮的Pose.html"><strong aria-hidden="true">5.6.</strong> 一个漂亮的Pose</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2013-04-5金色童年.html"><strong aria-hidden="true">5.7.</strong> 金色童年</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2013-05-2可爱的小孙女.html"><strong aria-hidden="true">5.8.</strong> 可爱的小孙女</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2013-10-1祖国啊我亲爱的祖国.html"><strong aria-hidden="true">5.9.</strong> 祖国啊我亲爱的祖国</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2014-05-1梦想从这里起飞.html"><strong aria-hidden="true">5.10.</strong> 梦想从这里起飞</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2014-07-10游凤凰古城.html"><strong aria-hidden="true">5.11.</strong> 游凤凰古城</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2015-06-20飞天玉宇.html"><strong aria-hidden="true">5.12.</strong> 飞天玉宇</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2015-07-10信步汉阳江滩有感.html"><strong aria-hidden="true">5.13.</strong> 信步汉阳江滩有感</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2015-10-5宿镇远.html"><strong aria-hidden="true">5.14.</strong> 宿镇远</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2016-08-24采桑子.html"><strong aria-hidden="true">5.15.</strong> 采桑子</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2016-09-1乡情.html"><strong aria-hidden="true">5.16.</strong> 乡情</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2016-11-19中国梦.html"><strong aria-hidden="true">5.17.</strong> 中国梦</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2016-12-10冬游沙坪公园即景.html"><strong aria-hidden="true">5.18.</strong> 冬游沙坪公园即景</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2016-12-13仲冬游大学城.html"><strong aria-hidden="true">5.19.</strong> 仲冬游大学城</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2016-12-8慰良兄.html"><strong aria-hidden="true">5.20.</strong> 慰良兄</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2016-12-9闻同学聚会有感.html"><strong aria-hidden="true">5.21.</strong> 闻同学聚会有感</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-03-2无题.html"><strong aria-hidden="true">5.22.</strong> 无题</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-04-5清明.html"><strong aria-hidden="true">5.23.</strong> 清明</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-11-25贺新房落成.html"><strong aria-hidden="true">5.24.</strong> 贺新房落成</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-12-12再见！新舍.html"><strong aria-hidden="true">5.25.</strong> 再见！新舍</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-12-18六十六岁生日感言.html"><strong aria-hidden="true">5.26.</strong> 六十六岁生日感言</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-12-23题孙女画.html"><strong aria-hidden="true">5.27.</strong> 题孙女画</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-12-25信仰.html"><strong aria-hidden="true">5.28.</strong> 信仰</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-12-9暖冬.html"><strong aria-hidden="true">5.29.</strong> 暖冬</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-7-4别了，我的老宅.html"><strong aria-hidden="true">5.30.</strong> 别了，我的老宅</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-8-10七夕赋.html"><strong aria-hidden="true">5.31.</strong> 七夕赋</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-9-10师颂.html"><strong aria-hidden="true">5.32.</strong> 师颂</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2017-9-4秋思.html"><strong aria-hidden="true">5.33.</strong> 秋思</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-1-15早春.html"><strong aria-hidden="true">5.34.</strong> 早春</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-1-24腊八粥怀想.html"><strong aria-hidden="true">5.35.</strong> 腊八粥怀想</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-10-23霜降.html"><strong aria-hidden="true">5.36.</strong> 霜降</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-11-3周六游鹅岭公园.html"><strong aria-hidden="true">5.37.</strong> 周六游鹅岭公园</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-12-6十岁生日寄语.html"><strong aria-hidden="true">5.38.</strong> 十岁生日寄语</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-4-2清明祭母.html"><strong aria-hidden="true">5.39.</strong> 清明祭母</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-6-2端阳颂.html"><strong aria-hidden="true">5.40.</strong> 端阳颂</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-8-16山庄聚会.html"><strong aria-hidden="true">5.41.</strong> 山庄聚会</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2018-9-16致敬——胡海燕同志.html"><strong aria-hidden="true">5.42.</strong> 致敬——胡海燕同志</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-12-31岁末游北碚缙云山国家级自然森林.html"><strong aria-hidden="true">5.43.</strong> 岁末游北碚缙云山国家级自然森林</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-3-21春.html"><strong aria-hidden="true">5.44.</strong> 春</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-3-27志于胸.html"><strong aria-hidden="true">5.45.</strong> 志于胸</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-4-16赞邱兄携孙女游越秀山.html"><strong aria-hidden="true">5.46.</strong> 赞邱兄携孙女游越秀山</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-6-16七律《父亲节》.html"><strong aria-hidden="true">5.47.</strong> 七律《父亲节》</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-7-12老牛.html"><strong aria-hidden="true">5.48.</strong> 老牛</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-7-25同学情.html"><strong aria-hidden="true">5.49.</strong> 同学情</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-8-10人生感悟.html"><strong aria-hidden="true">5.50.</strong> 人生感悟</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-8-16绝句(1).html"><strong aria-hidden="true">5.51.</strong> 绝句(1)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-8-17门前花坛.html"><strong aria-hidden="true">5.52.</strong> 门前花坛</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-8-27别了，故乡.html"><strong aria-hidden="true">5.53.</strong> 别了，故乡</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-9-19长相思.html"><strong aria-hidden="true">5.54.</strong> 长相思</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2019-9-25忆中秋.html"><strong aria-hidden="true">5.55.</strong> 忆中秋</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2020-2-2坚信政府有方.html"><strong aria-hidden="true">5.56.</strong> 坚信政府有方</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2020-3-2解读《朽矣》.html"><strong aria-hidden="true">5.57.</strong> 解读《朽矣》</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2020-4-4蝶恋花.悼英烈.html"><strong aria-hidden="true">5.58.</strong> 蝶恋花.悼英烈</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2021-12-4古稀赋.html"><strong aria-hidden="true">5.59.</strong> 古稀赋</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2023-8-25秋夜盛景.html"><strong aria-hidden="true">5.60.</strong> 秋夜盛景</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-1-20七律.html"><strong aria-hidden="true">5.61.</strong> 七律</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-10-1余晖.html"><strong aria-hidden="true">5.62.</strong> 余晖</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-10-20时间慢些走.html"><strong aria-hidden="true">5.63.</strong> 时间慢些走</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-10-28咏枫叶.html"><strong aria-hidden="true">5.64.</strong> 咏枫叶</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-11-1心声.html"><strong aria-hidden="true">5.65.</strong> 心声</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-11-8忧孙.html"><strong aria-hidden="true">5.66.</strong> 忧孙</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-12-6七律(1).html"><strong aria-hidden="true">5.67.</strong> 七律(1)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-8-18晚岁闲居乐.html"><strong aria-hidden="true">5.68.</strong> 晚岁闲居乐</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-9-24六十周年同窗庆典.html"><strong aria-hidden="true">5.69.</strong> 六十周年同窗庆典</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2024-9-8同学六十年庆典感言.html"><strong aria-hidden="true">5.70.</strong> 同学六十年庆典感言</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-10-20秋末杂兴.html"><strong aria-hidden="true">5.71.</strong> 秋末杂兴</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-2-12良宵佳节盛景.html"><strong aria-hidden="true">5.72.</strong> 良宵佳节盛景</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-2-9悼李德年同窗.html"><strong aria-hidden="true">5.73.</strong> 悼李德年同窗</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-6-1六.一》寄孙女励勉.html"><strong aria-hidden="true">5.74.</strong> 六.一》寄孙女励勉</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-6-22感怀叮嘱.html"><strong aria-hidden="true">5.75.</strong> 感怀叮嘱</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-6-25寄情岁月.html"><strong aria-hidden="true">5.76.</strong> 寄情岁月</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-8-12秋韵闲吟.html"><strong aria-hidden="true">5.77.</strong> 秋韵闲吟</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-9-16清平乐·秋晓花蝶.html"><strong aria-hidden="true">5.78.</strong> 清平乐·秋晓花蝶</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-9-23珞珈秋日晓行.html"><strong aria-hidden="true">5.79.</strong> 珞珈秋日晓行</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2025-9-26华科秋韵.html"><strong aria-hidden="true">5.80.</strong> 华科秋韵</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="诗歌/2026-1-10梅花.html"><strong aria-hidden="true">5.81.</strong> 梅花</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="小说.html"><strong aria-hidden="true">6.</strong> 小说</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="小说/2022-07-16色鬼的覆灭.html"><strong aria-hidden="true">6.1.</strong> 色鬼的覆灭</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="小说/2022-09-21旧梦新希.html"><strong aria-hidden="true">6.2.</strong> 旧梦新希</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="小说/2023-08-25槐树村的阴霾与曙光.html"><strong aria-hidden="true">6.3.</strong> 槐树村的阴霾与曙光</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="小说/2023-10-5绿野新生.html"><strong aria-hidden="true">6.4.</strong> 绿野新生</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="小说/2024-04-20曾岭村的春天.html"><strong aria-hidden="true">6.5.</strong> 曾岭村的春天</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="小说/2025-04-10玉兰落.html"><strong aria-hidden="true">6.6.</strong> 玉兰落</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记.html"><strong aria-hidden="true">7.</strong> 游记</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2005-07-5夜航三峡.html"><strong aria-hidden="true">7.1.</strong> 夜航三峡</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2011-07-30游记三则.html"><strong aria-hidden="true">7.2.</strong> 游记三则</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2012-03-25春赏宝顶.html"><strong aria-hidden="true">7.3.</strong> 春赏宝顶</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2012-04-20暮春安居，枕水寻古.html"><strong aria-hidden="true">7.4.</strong> 暮春安居，枕水寻古</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2013-10-13登歌乐山.html"><strong aria-hidden="true">7.5.</strong> 登歌乐山</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2014-07-9凤凰古城游记.html"><strong aria-hidden="true">7.6.</strong> 凤凰古城游记</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2015-10-5泛筏漓江.html"><strong aria-hidden="true">7.7.</strong> 泛筏漓江</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2021-04-17暮春游阆中古城.html"><strong aria-hidden="true">7.8.</strong> 暮春游阆中古城</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2021-10-5仙女山揽胜.html"><strong aria-hidden="true">7.9.</strong> 仙女山揽胜</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2021-12-4古刹仙风.html"><strong aria-hidden="true">7.10.</strong> 古刹仙风</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2022-05-3钓鱼城初夏.html"><strong aria-hidden="true">7.11.</strong> 钓鱼城初夏</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2025-09-23珞珈秋晓，一日倾怀.html"><strong aria-hidden="true">7.12.</strong> 珞珈秋晓，一日倾怀</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="游记/2025-09-28户部巷里的武汉滋味.html"><strong aria-hidden="true">7.13.</strong> 户部巷里的武汉滋味</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文.html"><strong aria-hidden="true">8.</strong> 议论文</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2005-12-2淡泊人生.html"><strong aria-hidden="true">8.1.</strong> 淡泊人生</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2006-03-2学不可以已.html"><strong aria-hidden="true">8.2.</strong> 学不可以已</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2006-04-17懂与装懂.html"><strong aria-hidden="true">8.3.</strong> 懂与装懂</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2007-06-10生活就在手中.html"><strong aria-hidden="true">8.4.</strong> 生活就在手中</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2008-05-21谦虚.html"><strong aria-hidden="true">8.5.</strong> 谦虚</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2008-10-15出头.html"><strong aria-hidden="true">8.6.</strong> 出头</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2009-06-25邻里.html"><strong aria-hidden="true">8.7.</strong> 邻里</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2010-06-21母爱如水.html"><strong aria-hidden="true">8.8.</strong> 母爱如水</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2011-07-30用微笑面对生活.html"><strong aria-hidden="true">8.9.</strong> 用微笑面对生活</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2012-02-9坦荡，是人生最无悔的修行.html"><strong aria-hidden="true">8.10.</strong> 坦荡，是人生最无悔的修行</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2013-11-19敢为人先.html"><strong aria-hidden="true">8.11.</strong> 敢为人先</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2014-02-12诚信：做人之本，社会之基.html"><strong aria-hidden="true">8.12.</strong> 诚信：做人之本，社会之基</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2015-04-15戳穿“善举一生”的伪善面具.html"><strong aria-hidden="true">8.13.</strong> 戳穿“善举一生”的伪善面具</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2017-03-10世事如棋.html"><strong aria-hidden="true">8.14.</strong> 世事如棋</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2018-03-12谈勤俭.html"><strong aria-hidden="true">8.15.</strong> 谈勤俭</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2023-12-13人生如梦.html"><strong aria-hidden="true">8.16.</strong> 人生如梦</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="议论文/2025-01-9冷静沉稳，行稳致远.html"><strong aria-hidden="true">8.17.</strong> 冷静沉稳，行稳致远</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="杂文.html"><strong aria-hidden="true">9.</strong> 杂文</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="杂文/2008-09-20生活.html"><strong aria-hidden="true">9.1.</strong> 生活</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="杂文/2020-11-22非凡2020.html"><strong aria-hidden="true">9.2.</strong> 非凡2020</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="杂文/2021-12-4七十生日感言.html"><strong aria-hidden="true">9.3.</strong> 七十生日感言</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="杂文/2024-08-25顽强的毅力战胜抑郁.html"><strong aria-hidden="true">9.4.</strong> 顽强的毅力战胜抑郁</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="杂文/2024-12-2破茧成蝶，重寻光明.html"><strong aria-hidden="true">9.5.</strong> 破茧成蝶，重寻光明</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="杂文/2025-01元旦献词.html"><strong aria-hidden="true">9.6.</strong> 元旦献词</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="杂文/2025-01-3古稀学车记：坚持还是放弃？.html"><strong aria-hidden="true">9.7.</strong> 古稀学车记：坚持还是放弃？</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="日记.html"><strong aria-hidden="true">10.</strong> 日记</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="日记/2009-09-22离别故土赴渝记.html"><strong aria-hidden="true">10.1.</strong> 离别故土赴渝记</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="日记/2009-09-23扑怀.html"><strong aria-hidden="true">10.2.</strong> 扑怀</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="日记/2009-10-30小衣米（一）.html"><strong aria-hidden="true">10.3.</strong> 小衣米（一）</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="日记/2009-11-22重踏归途.html"><strong aria-hidden="true">10.4.</strong> 重踏归途</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="日记/2010-12-152010年的第一场雪.html"><strong aria-hidden="true">10.5.</strong> 2010年的第一场雪</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="日记/2011-03-20别亦难.html"><strong aria-hidden="true">10.6.</strong> 别亦难</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="日记/2011-10-16装满童真的挎包.html"><strong aria-hidden="true">10.7.</strong> 装满童真的挎包</a></span></li></ol></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            // Check both with and without the '.html' suffix to be robust against pretty URLs
            if (link.href.replace(/\.html$/, '') === current_page.replace(/\.html$/, '')
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

