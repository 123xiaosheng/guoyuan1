// 模拟数据存储
const AppData = {
    // 用户信息
    currentUser: null,
    
    // 商品数据
    products: [
        {
            id: 1,
            name: "陕西红富士苹果",
            farmer: "张大叔家",
            farmerId: 1,
            price: 28.8,
            originalPrice: 38.0,
            image: "🍎",
            category: "苹果",
            description: "来自陕西的优质红富士苹果，脆甜多汁，营养丰富",
            stock: 100,
            groupBuyPrice: 24.8,
            groupBuyMin: 3,
            groupBuyCurrent: 1
        },
        {
            id: 2,
            name: "赣南脐橙",
            farmer: "李阿姨家",
            farmerId: 2,
            price: 35.0,
            originalPrice: 45.0,
            image: "🍊",
            category: "橙子",
            description: "赣南脐橙，果肉饱满，甜度适中，维C丰富",
            stock: 80,
            groupBuyPrice: 30.0,
            groupBuyMin: 5,
            groupBuyCurrent: 2
        },
        {
            id: 3,
            name: "烟台大樱桃",
            farmer: "王大哥家",
            farmerId: 3,
            price: 58.0,
            originalPrice: 78.0,
            image: "🍒",
            category: "樱桃",
            description: "烟台大樱桃，个大饱满，口感极佳",
            stock: 50,
            groupBuyPrice: 52.0,
            groupBuyMin: 3,
            groupBuyCurrent: 0
        },
        {
            id: 4,
            name: "新疆库尔勒香梨",
            farmer: "赵大姐家",
            farmerId: 4,
            price: 32.0,
            originalPrice: 42.0,
            image: "🍐",
            category: "梨",
            description: "新疆库尔勒香梨，皮薄肉细，香甜可口",
            stock: 90,
            groupBuyPrice: 28.0,
            groupBuyMin: 4,
            groupBuyCurrent: 1
        },
        {
            id: 5,
            name: "海南芒果",
            farmer: "陈大叔家",
            farmerId: 5,
            price: 42.0,
            originalPrice: 55.0,
            image: "🥭",
            category: "芒果",
            description: "海南优质芒果，果肉细腻，香甜浓郁",
            stock: 60,
            groupBuyPrice: 38.0,
            groupBuyMin: 3,
            groupBuyCurrent: 0
        },
        {
            id: 6,
            name: "陕西猕猴桃",
            farmer: "刘阿姨家",
            farmerId: 6,
            price: 38.0,
            originalPrice: 48.0,
            image: "🥝",
            category: "猕猴桃",
            description: "陕西猕猴桃，维C之王，酸甜适中",
            stock: 70,
            groupBuyPrice: 33.0,
            groupBuyMin: 4,
            groupBuyCurrent: 2
        },
        {
            id: 7,
            name: "慈梨（清甜脆爽）",
            farmer: "慕翠萍",
            farmerId: 7,
            price: 29.9,
            originalPrice: 39.9,
            image: "🍐",
            category: "梨",
            description: "慈梨清甜多汁、口感爽脆，适合直接鲜食或做冰糖梨水",
            stock: 120,
            groupBuyPrice: 26.9,
            groupBuyMin: 4,
            groupBuyCurrent: 1
        },
        {
            id: 8,
            name: "慈梨（家庭装）",
            farmer: "宋光发",
            farmerId: 8,
            price: 31.5,
            originalPrice: 41.5,
            image: "🍐",
            category: "梨",
            description: "精选慈梨，果形匀称、汁水充足，适合宿舍/家庭分享",
            stock: 100,
            groupBuyPrice: 27.9,
            groupBuyMin: 5,
            groupBuyCurrent: 2
        },
        {
            id: 9,
            name: "慈梨（脆甜小果）",
            farmer: "宋述光",
            farmerId: 9,
            price: 28.8,
            originalPrice: 38.8,
            image: "🍐",
            category: "梨",
            description: "小果更脆甜，洗净即食，课间补水很舒服",
            stock: 110,
            groupBuyPrice: 25.8,
            groupBuyMin: 4,
            groupBuyCurrent: 0
        },
        {
            id: 10,
            name: "慈梨（礼盒装）",
            farmer: "王莱杰",
            farmerId: 10,
            price: 45.0,
            originalPrice: 59.0,
            image: "🍐",
            category: "梨",
            description: "慈梨礼盒装，适合送老师/同学，把一份清甜也送到心里",
            stock: 60,
            groupBuyPrice: 39.9,
            groupBuyMin: 3,
            groupBuyCurrent: 1
        },
        {
            id: 11,
            name: "慈梨（当季鲜采）",
            farmer: "王莱艳",
            farmerId: 11,
            price: 30.8,
            originalPrice: 40.8,
            image: "🍐",
            category: "梨",
            description: "当季鲜采慈梨，果肉细嫩，入口有淡淡清香",
            stock: 95,
            groupBuyPrice: 27.0,
            groupBuyMin: 4,
            groupBuyCurrent: 2
        },
        {
            id: 12,
            name: "慈梨（爽口多汁）",
            farmer: "闫淑军",
            farmerId: 12,
            price: 29.0,
            originalPrice: 39.0,
            image: "🍐",
            category: "梨",
            description: "脆、甜、润，咬一口像把春天的水分含在嘴里",
            stock: 105,
            groupBuyPrice: 25.9,
            groupBuyMin: 5,
            groupBuyCurrent: 1
        },
        {
            id: 13,
            name: "慈梨（清润梨水推荐）",
            farmer: "纪涛",
            farmerId: 13,
            price: 33.0,
            originalPrice: 43.0,
            image: "🍐",
            category: "梨",
            description: "清润不腻，适合熬梨水、做银耳雪梨羹",
            stock: 85,
            groupBuyPrice: 29.0,
            groupBuyMin: 3,
            groupBuyCurrent: 0
        },
        {
            id: 14,
            name: "慈梨（脆甜大果）",
            farmer: "王双慧",
            farmerId: 14,
            price: 34.8,
            originalPrice: 46.8,
            image: "🍐",
            category: "梨",
            description: "大果更满足，一只梨就能补足一下午的清爽",
            stock: 90,
            groupBuyPrice: 30.8,
            groupBuyMin: 4,
            groupBuyCurrent: 2
        },
        {
            id: 15,
            name: "慈梨（学生优选）",
            farmer: "苏国辉",
            farmerId: 15,
            price: 29.8,
            originalPrice: 39.8,
            image: "🍐",
            category: "梨",
            description: "学生优选慈梨，性价比更高，适合日常囤水果",
            stock: 140,
            groupBuyPrice: 26.8,
            groupBuyMin: 6,
            groupBuyCurrent: 3
        },
        {
            id: 16,
            name: "慈梨（清甜脆口）",
            farmer: "王旭娟",
            farmerId: 16,
            price: 30.5,
            originalPrice: 40.5,
            image: "🍐",
            category: "梨",
            description: "清甜脆口，果香淡雅，越嚼越甜",
            stock: 115,
            groupBuyPrice: 27.5,
            groupBuyMin: 4,
            groupBuyCurrent: 1
        },
        {
            id: 17,
            name: "慈梨（鲜脆多汁）",
            farmer: "赵庆玲",
            farmerId: 17,
            price: 30.0,
            originalPrice: 40.0,
            image: "🍐",
            category: "梨",
            description: "鲜脆多汁，适合运动后或熬夜学习后补水",
            stock: 100,
            groupBuyPrice: 26.9,
            groupBuyMin: 5,
            groupBuyCurrent: 2
        },
        {
            id: 18,
            name: "慈梨（果香浓郁）",
            farmer: "王振勇",
            farmerId: 18,
            price: 32.8,
            originalPrice: 42.8,
            image: "🍐",
            category: "梨",
            description: "果香更足、甜度更稳，冰镇后口感更脆爽",
            stock: 88,
            groupBuyPrice: 29.8,
            groupBuyMin: 3,
            groupBuyCurrent: 0
        },
        {
            id: 19,
            name: "慈梨（清润甘甜）",
            farmer: "张鲁南",
            farmerId: 19,
            price: 29.5,
            originalPrice: 39.5,
            image: "🍐",
            category: "梨",
            description: "清润甘甜，入口不涩，适合全家老少",
            stock: 125,
            groupBuyPrice: 26.5,
            groupBuyMin: 5,
            groupBuyCurrent: 1
        },
        {
            id: 20,
            name: "慈梨（薄皮细肉）",
            farmer: "王福玲",
            farmerId: 20,
            price: 33.5,
            originalPrice: 45.0,
            image: "🍐",
            category: "梨",
            description: "薄皮细肉，甜而不腻，洗洗就能吃到心满意足",
            stock: 92,
            groupBuyPrice: 29.5,
            groupBuyMin: 4,
            groupBuyCurrent: 2
        },
        {
            id: 21,
            name: "慈梨（脆甜收藏款）",
            farmer: "王春梅",
            farmerId: 21,
            price: 31.8,
            originalPrice: 41.8,
            image: "🍐",
            category: "梨",
            description: "挑选更均匀的慈梨，脆甜稳定，适合长期回购",
            stock: 108,
            groupBuyPrice: 28.8,
            groupBuyMin: 5,
            groupBuyCurrent: 1
        },
        {
            id: 22,
            name: "慈梨（清甜耐放）",
            farmer: "王峰",
            farmerId: 22,
            price: 30.8,
            originalPrice: 40.8,
            image: "🍐",
            category: "梨",
            description: "清甜耐放，带到宿舍慢慢吃也不容易变软",
            stock: 130,
            groupBuyPrice: 27.8,
            groupBuyMin: 6,
            groupBuyCurrent: 2
        }
    ],
    
    // 果农故事
    farmerStories: [
        {
            id: 1,
            farmerName: "张大叔家",
            studentName: "张同学",
            university: "西安交通大学",
            story: "张大叔家有3个孩子，大女儿正在西安交大读大三，学的是计算机专业。家里主要靠种植苹果为生，但批发商收购价格太低，一年辛苦下来，除去成本，收入微薄。张同学很懂事，平时省吃俭用，还做兼职补贴家用。我们希望通过这个平台，让更多同学能吃到优质苹果，同时也能帮助张同学的家庭减轻负担。",
            location: "陕西延安"
        },
        {
            id: 2,
            farmerName: "李阿姨家",
            studentName: "李同学",
            university: "南昌大学",
            story: "李阿姨和丈夫都是果农，儿子在南昌大学读大二。家里种植脐橙已有20多年，但近年来销售渠道单一，价格被压得很低。李同学很孝顺，每次回家都会帮父母摘橙子、打包。我们希望能通过这个平台，让李阿姨家的好橙子直接送到同学们手中，价格更合理，品质更放心。",
            location: "江西赣州"
        },
        {
            id: 3,
            farmerName: "王大哥家",
            studentName: "王同学",
            university: "山东大学",
            story: "王大哥家种植樱桃，女儿在山东大学读大一。樱桃种植需要精细管理，成本较高，但批发收购价却不高。王同学刚上大学，学费和生活费给家里带来不小压力。我们希望通过这个平台，让更多同学品尝到新鲜优质的烟台大樱桃，同时帮助王同学的家庭。",
            location: "山东烟台"
        },
        {
            id: 7,
            farmerName: "慕翠萍",
            studentName: "慕雨桐",
            university: "河北农业大学",
            location: "山东省烟台市莱阳市西赵格庄",
            story: `慕翠萍阿姨家在<strong>西赵格庄</strong>，院子不大，却总被她收拾得干干净净。慈梨成熟时，她清晨天还没亮就下地，怕太阳一晒，梨子的清香就“跑”了。<br><br>
            她的女儿雨桐上大学后，最惦记的不是新衣服，而是家里那棵每年最先开花的老梨树。雨桐说：“我在学校多学一点，将来就能让妈妈少弯一点腰。”为了不让孩子担心，阿姨总在视频里笑着说“都好”，可她手上的茧、掌心的裂口，怎么都藏不住。<br><br>
            这份慈梨，是阿姨一颗颗挑出来的。她希望同学们咬下去时，能尝到那种很踏实的甜——像家里灶台上温着的那锅热水，平平常常，却能把人心暖透。`
        },
        {
            id: 8,
            farmerName: "宋光发",
            studentName: "宋佳宁",
            university: "燕山大学",
            location: "山东省烟台市莱阳市东赵格庄",
            story: `宋光发叔叔在<strong>东赵格庄</strong>种梨很多年，话不多，做事却很细。每次装箱前，他都会把梨子在袖口上轻轻擦一下，像是给它们“整理仪容”，生怕同学们收到时有一点点失望。<br><br>
            佳宁读大学后，周末会去图书馆打工，她说：“我想把学费从‘家里负担’变成‘我们一起完成’。”叔叔听了只点点头，转身又去修剪树枝。他知道，孩子的努力需要被看见，也需要被接住。<br><br>
            这些慈梨，是叔叔给孩子的“无声回信”。他把心事放在每一颗梨的甜里：愿你在外面再辛苦，回头总能有一口清甜，让你记得自己从哪里出发。`
        },
        {
            id: 9,
            farmerName: "宋述光",
            studentName: "宋书言",
            university: "河北师范大学",
            location: "山东省烟台市莱阳市东赵格庄",
            story: `在<strong>东赵格庄</strong>，宋述光叔叔家的梨园紧挨着一条小路。路过的人常听见他在树下念叨：“今年得让它们长得更甜些。”那不是对梨说的，更像是对生活说的。<br><br>
            书言读的是师范专业，想当老师。她说自己最佩服父亲的一点，是“再难也不让人欠你的人情”。可父亲知道，孩子走得越远，家里越需要一点点稳定的收入。<br><br>
            于是叔叔把慈梨分成大小两类：大的留给拼团、让价格更实惠；小的也不浪费，挑最脆甜的装给同学们。他说：“梨不分大小，心意也不分轻重。”`
        },
        {
            id: 10,
            farmerName: "王莱杰",
            studentName: "王一珂",
            university: "天津大学",
            location: "山东省烟台市莱阳市四真庄",
            story: `王莱杰大哥住在<strong>四真庄</strong>，每年最忙的时候，他反而最舍得花时间“慢一点”——慢在挑果、慢在打包、慢在写那张小卡片。卡片上常只有几句话：谢谢你们愿意尝一尝我们的梨。<br><br>
            一珂上大学后，最怕父亲省吃俭用。她把奖学金的一部分寄回家，父亲却转手买了新的果袋和胶带，说：“你在学校的努力，我在地里也要跟上。”<br><br>
            这份慈梨礼盒，是他想送给女儿，也想送给每个认真生活的人：别怕路远，远方的你被惦记着；别怕苦，甜总会在某个瞬间回到舌尖。`
        },
        {
            id: 11,
            farmerName: "王莱艳",
            studentName: "王安然",
            university: "河北大学",
            location: "山东省烟台市莱阳市四真庄",
            story: `王莱艳大姐在<strong>四真庄</strong>出了名的细心。她会把梨子放在掌心掂一掂，听声音、看果点，像在确认一件重要的事：这颗梨，能不能让收件的同学开心。<br><br>
            安然刚上大学那年，家里遇上了病虫害，大姐夜里睡不踏实。孩子在电话那头说：“妈，你别怕，我在学校挺好的。”大姐却更明白，孩子的“挺好”背后，是把委屈和想家都咽下去。<br><br>
            所以她把慈梨做成“当季鲜采”，宁愿自己多跑几趟，也想让同学们吃到最清新的那一口。她说：“你们吃得舒服一点，我就放心一点。”`
        },
        {
            id: 12,
            farmerName: "闫淑军",
            studentName: "闫星月",
            university: "河北科技大学",
            location: "山东省烟台市莱阳市四真庄",
            story: `闫淑军大哥在<strong>四真庄</strong>常被人称作“靠谱的人”。果园里哪棵树需要补肥、哪段水管该换，他记得清清楚楚。慈梨成熟那几天，他的手总是湿的——一会儿洗果，一会儿拎水，一会儿给箱子贴胶带。<br><br>
            星月在学校社团里做志愿者，忙得团团转，却每晚都给父亲发一句“今天也挺好”。大哥看见了，就在梨园里多站一会儿，像在用这片树影替孩子挡挡风。<br><br>
            他把慈梨的“爽口多汁”当作对同学们的祝福：希望你们在压力大的日子里，也能有一口清爽，把心里的褶皱抚平一点点。`
        },
        {
            id: 13,
            farmerName: "纪涛",
            studentName: "纪小满",
            university: "山东农业大学",
            location: "山东省烟台市莱阳市四真庄",
            story: `纪涛大哥在<strong>四真庄</strong>爱研究做梨水。忙完一天，他会把碎果切块，丢进锅里，放两片姜、几粒枸杞，慢慢煮到屋里都是香气。<br><br>
            小满读农学，假期回家就跟父亲一起看土壤湿度、记温度。父女俩在地头讨论得认真，旁人听不懂，却能看见他们眼里的光。大哥说：“孩子读书，是把咱这片地的未来也读明白了。”<br><br>
            这批慈梨，大哥特意挑“适合熬梨水”的。想让同学们在换季、熬夜、嗓子不舒服的时候，有一锅简简单单的热甜，像家里人递来的那杯温水。`
        },
        {
            id: 14,
            farmerName: "王双慧",
            studentName: "王若晴",
            university: "北京林业大学",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `王双慧大姐家在<strong>芦儿港村</strong>。她说自己最怕的不是辛苦，而是“辛苦被浪费”。以前梨子要靠贩子来收，价格一压再压，她看着一箱箱好梨心疼得很。<br><br>
            若晴在北京读书，最想念的是家里那口井边的凉风。她把生活费记在本子上，算得细到一块钱；大姐知道，却假装不知道，只在寄梨时多塞一袋梨干，怕孩子嘴馋。<br><br>
            大果慈梨，是大姐最舍得拿出来的那一批。她说：“你们肯买，我就能把孩子留在课堂里；你们肯吃，我就觉得这份辛苦有了回声。”`
        },
        {
            id: 15,
            farmerName: "苏国辉",
            studentName: "苏远航",
            university: "河北工业大学",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `苏国辉大叔在<strong>芦儿港村</strong>很爱笑，笑起来眼角都是纹。可真到收成不好那年，他笑得少了。后来远航上大学，他又把笑找回来了：孩子说要学会“把日子过得有办法”。<br><br>
            大叔把慈梨当作“学生优选”，价格压得更实惠。有人劝他别这么拼，他却说：“同学们省一点钱，我家孩子就多一分底气。”<br><br>
            他常在打包时念叨：“愿每一箱梨，都能替我给你们递个问候。”这份问候不华丽，却很真：愿你们在追梦的路上，别忘了照顾自己，也别忘了你们的努力有人珍惜。`
        },
        {
            id: 16,
            farmerName: "王旭娟",
            studentName: "王知夏",
            university: "河北经贸大学",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `王旭娟阿姨在<strong>芦儿港村</strong>有个小习惯：每装好一箱梨，都要轻轻拍两下纸箱，像是把“路上要平安”拍进去。她说，梨子不怕颠簸，人怕。<br><br>
            知夏上大学后第一次离家，阿姨在车站转了好几圈，直到看不见孩子的背影。后来每次收梨，她都会把最漂亮的一颗留出来，放在屋里，等孩子寒暑假回来吃。<br><br>
            现在，这份清甜脆口的慈梨，也被她分享给更多同学。阿姨说：“你们在外面读书不容易，吃点甜的，心里就亮一点。”`
        },
        {
            id: 17,
            farmerName: "赵庆玲",
            studentName: "赵闻溪",
            university: "东北大学秦皇岛分校",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `赵庆玲大姐在<strong>芦儿港村</strong>做事麻利，收梨像打仗一样利落。可她心里最柔软的地方，永远留给孩子。闻溪在学校读工科，作业多到深夜，大姐就学着在手机里做“提醒”：按时吃饭、别老喝咖啡。<br><br>
            大姐说，慈梨最像孩子：外表朴素，里面却很甜。她把“鲜脆多汁”当作对同学们的鼓励——累的时候，记得喝水，记得喘气，记得给自己一点点甜。<br><br>
            她最想听到的一句话不是“卖得多”，而是“同学收到说很好吃”。因为那意味着，她的认真被看见了。`
        },
        {
            id: 18,
            farmerName: "王振勇",
            studentName: "王峻熙",
            university: "河北工程大学",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `王振勇大哥在<strong>芦儿港村</strong>有个老收音机，干活时总放着。收音机里播到“孩子要好好读书”这句话，他会把音量调大一点，像在给自己打气。<br><br>
            峻熙读大学后开始做家教，想减轻家里负担。大哥知道后，没说“别去”，只是在每次寄梨时多写一句：累了就歇歇，别硬扛。<br><br>
            这批果香浓郁的慈梨，是他挑了很久的“稳甜”款。他说，日子也该像梨一样：不必惊艳，但要踏实、要可靠，要在最需要的时候给人一点力量。`
        },
        {
            id: 19,
            farmerName: "张鲁南",
            studentName: "张予安",
            university: "河北地质大学",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `张鲁南大哥在<strong>芦儿港村</strong>常说一句话：“人要对得起土地。”他宁愿少用一点催熟，也要让梨子慢慢长到最合适的甜度。<br><br>
            予安在学校学地质，常跟父亲聊“土壤”。大哥听不太懂，却听得很认真，因为那是孩子的世界。孩子越讲越兴奋，他就越觉得：再辛苦也值。<br><br>
            清润甘甜的慈梨，是他想送给同学们的一份“安心”。吃下去不涩、不腻，就像有人在你忙碌的日子里轻轻说：慢慢来，你已经很棒了。`
        },
        {
            id: 20,
            farmerName: "王福玲",
            studentName: "王书予",
            university: "河北医科大学",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `王福玲阿姨在<strong>芦儿港村</strong>照顾果园像照顾家人。哪棵树叶子发黄，她会立刻找原因；哪天下雨，她会把果袋检查一遍。<br><br>
            书予学医，实习很忙，回消息常常是凌晨。阿姨嘴上埋怨“怎么又熬夜”，手里却把最薄皮细肉的一批慈梨单独挑出来：她知道，孩子忙起来顾不上吃水果，就想用一口清甜把孩子“拉回身体里”。<br><br>
            她说：“你们在外面努力读书，我们在家里努力把梨种好。两边都用力，日子就会往好的方向走。”`
        },
        {
            id: 21,
            farmerName: "王春梅",
            studentName: "王念慈",
            university: "北京工商大学",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `王春梅大姐在<strong>芦儿港村</strong>最擅长“把难过化成事做”。遇到行情差，她不抱怨，就去学分级、学打包、学写商品介绍。她说：“梨会说话，只是要有人替它讲清楚。”<br><br>
            念慈在北京读书，常在地铁里背单词。大姐看见孩子发来的照片，心里酸，又忍不住骄傲。她把这份“脆甜收藏款”当作给孩子、也给同学们的一份鼓励：只要坚持，甜总会被等到。<br><br>
            同学们每一次下单，都是在告诉她：你的努力不是一个人在扛。`
        },
        {
            id: 22,
            farmerName: "王峰",
            studentName: "王清尧",
            university: "河北科技师范学院",
            location: "山东省烟台市莱阳市芦儿港村",
            story: `王峰大哥在<strong>芦儿港村</strong>喜欢把梨园收拾得整整齐齐，他说整洁让人心里安稳。孩子清尧读师范，最想当一名能“把学生拉一把”的老师。大哥听了，笑着说：“那你可得先把自己站稳。”<br><br>
            大哥把慈梨做成“清甜耐放”，因为他知道同学们买水果常常要放几天：上课、实习、社团，一转眼就忙过去。耐放不是偷懒，而是替你们想好了节奏。<br><br>
            他希望你们打开箱子时，会觉得被照顾到了——像有人在很远的地方，悄悄为你把生活铺平一点点。`
        }
    ],
    
    // 购物车
    cart: [],
    
    // 订单
    orders: [],
    
    // 待审核用户（学生和果农）
    pendingUsers: [],
    
    // 所有用户（包括已审核的）
    allUsers: [],
    
    // 管理员账号（默认）
    admin: {
        username: 'admin',
        password: 'admin123' // 实际应用中应该加密存储
    }
};

// 按分类获取默认图片路径
function getDefaultImageByCategory(category) {
    const imageMap = {
        '苹果': 'image/apple-1.jpg',
        '橙子': 'image/orange-1.jpg',
        '樱桃': 'image/cherry-1.jpg',
        '梨': 'image/pear-1.jpg',
        '芒果': 'image/mango-1.jpg',
        '猕猴桃': 'image/kiwi-1.jpg'
    };

    return imageMap[category] || 'image/apple-1.jpg';
}

// 规范化商品图片字段（把 emoji / 空值 转成真实图片路径）
function normalizeProductImages() {
    const emojiMap = {
        '🍎': 'image/apple-1.jpg',
        '🍊': 'image/orange-1.jpg',
        '🍒': 'image/cherry-1.jpg',
        '🍐': 'image/pear-1.jpg',
        '🥭': 'image/mango-1.jpg',
        '🥝': 'image/kiwi-1.jpg'
    };

    AppData.products = AppData.products.map(product => {
        const nextProduct = { ...product };

        if (!nextProduct.image) {
            nextProduct.image = getDefaultImageByCategory(nextProduct.category);
            return nextProduct;
        }

        if (emojiMap[nextProduct.image]) {
            nextProduct.image = emojiMap[nextProduct.image];
            return nextProduct;
        }

        return nextProduct;
    });
}

// 从localStorage加载数据
function loadData() {
    const savedUser = localStorage.getItem('currentUser');
    const savedCart = localStorage.getItem('cart');
    const savedOrders = localStorage.getItem('orders');
    const savedPendingUsers = localStorage.getItem('pendingUsers');
    const savedAllUsers = localStorage.getItem('allUsers');
    const savedProducts = localStorage.getItem('products');
    
    if (savedUser) {
        try {
            AppData.currentUser = JSON.parse(savedUser);
        } catch (e) {
            console.error('加载用户数据失败:', e);
        }
    }
    if (savedCart) {
        try {
            AppData.cart = JSON.parse(savedCart);
        } catch (e) {
            console.error('加载购物车数据失败:', e);
        }
    }
    if (savedOrders) {
        try {
            const ordersData = JSON.parse(savedOrders);
            if (Array.isArray(ordersData)) {
                AppData.orders = ordersData;
            }
        } catch (e) {
            console.error('加载订单数据失败:', e);
        }
    }
    if (savedPendingUsers) {
        try {
            const pendingUsersData = JSON.parse(savedPendingUsers);
            if (Array.isArray(pendingUsersData)) {
                AppData.pendingUsers = pendingUsersData;
            }
        } catch (e) {
            console.error('加载待审核用户数据失败:', e);
        }
    }
    if (savedAllUsers) {
        try {
            const allUsersData = JSON.parse(savedAllUsers);
            if (Array.isArray(allUsersData)) {
                AppData.allUsers = allUsersData;
            }
        } catch (e) {
            console.error('加载所有用户数据失败:', e);
        }
    }
    if (savedProducts) {
        try {
            const productsData = JSON.parse(savedProducts);
            if (Array.isArray(productsData)) {
                AppData.products = productsData;
            }
        } catch (e) {
            console.error('加载商品数据失败:', e);
        }
    }

    normalizeProductImages();
}

// 保存数据到localStorage
function saveData() {
    try {
        if (AppData.currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(AppData.currentUser));
        }
        if (AppData.cart) {
            localStorage.setItem('cart', JSON.stringify(AppData.cart));
        }
        if (AppData.orders && Array.isArray(AppData.orders)) {
            localStorage.setItem('orders', JSON.stringify(AppData.orders));
        }
        if (AppData.pendingUsers && Array.isArray(AppData.pendingUsers)) {
            localStorage.setItem('pendingUsers', JSON.stringify(AppData.pendingUsers));
        }
        if (AppData.allUsers && Array.isArray(AppData.allUsers)) {
            localStorage.setItem('allUsers', JSON.stringify(AppData.allUsers));
        }
        if (AppData.products && Array.isArray(AppData.products)) {
            localStorage.setItem('products', JSON.stringify(AppData.products));
        }
    } catch (e) {
        console.error('保存数据失败:', e);
    }
}

// 初始化加载数据
// 延迟执行，确保所有脚本都加载完成后再加载数据
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadData);
} else {
    // 如果文档已经加载完成，立即执行
    loadData();
}
