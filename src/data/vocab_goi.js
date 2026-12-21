// src/data/vocab_goi.js
// Xưởng Đóng Gói (zone: "goi") — từ vựng.
// Mỗi mục: id (goi_v###), zh, pinyin (tách âm tiết), vi, trap (bẫy dễ nhầm), tone (thanh điệu từng âm tiết, 0 = thanh nhẹ).
// File độc lập: không import file cũ, không sửa manifest_data.js / dataLoader.js.

export const ZONE_GOI = "goi";

export const VOCAB_GOI = [
  {
    "id": "goi_v001",
    "zone": "goi",
    "zh": "包装",
    "pinyin": "bāo zhuāng",
    "vi": "đóng gói, bao bì",
    "trap": "包 bāo thanh 1; 装 zhuāng thanh 1; hai âm 1-1, đừng đọc 装 thành zhuàng.",
    "tone": "1-1"
  },
  {
    "id": "goi_v002",
    "zone": "goi",
    "zh": "包装机",
    "pinyin": "bāo zhuāng jī",
    "vi": "máy đóng gói",
    "trap": "机 jī thanh 1; ba âm tiết 1-1-1, giữ giọng cao đều.",
    "tone": "1-1-1"
  },
  {
    "id": "goi_v003",
    "zone": "goi",
    "zh": "吸塑",
    "pinyin": "xī sù",
    "vi": "vỉ nhựa hút chân không (blister)",
    "trap": "塑 sù thanh 4, đừng đọc shuò; 吸 xī thanh 1 (hút).",
    "tone": "1-4"
  },
  {
    "id": "goi_v004",
    "zone": "goi",
    "zh": "吸塑盒",
    "pinyin": "xī sù hé",
    "vi": "khay/vỉ nhựa blister",
    "trap": "盒 hé thanh 2; 吸塑盒 là khay nhựa định hình, khác 纸盒 (hộp giấy).",
    "tone": "1-4-2"
  },
  {
    "id": "goi_v005",
    "zone": "goi",
    "zh": "泡壳",
    "pinyin": "pào ké",
    "vi": "vỏ blister, mai nhựa",
    "trap": "泡 pào thanh 4; 壳 ké thanh 2 (chỉ đọc qiào ở 地壳).",
    "tone": "4-2"
  },
  {
    "id": "goi_v006",
    "zone": "goi",
    "zh": "塑料",
    "pinyin": "sù liào",
    "vi": "nhựa, chất liệu nhựa",
    "trap": "塑 sù thanh 4 và 料 liào thanh 4; hai thanh 4 liền nhau.",
    "tone": "4-4"
  },
  {
    "id": "goi_v007",
    "zone": "goi",
    "zh": "塑料袋",
    "pinyin": "sù liào dài",
    "vi": "túi nhựa",
    "trap": "袋 dài thanh 4; ba thanh 4 liên tiếp, đọc dứt khoát.",
    "tone": "4-4-4"
  },
  {
    "id": "goi_v008",
    "zone": "goi",
    "zh": "彩盒",
    "pinyin": "cǎi hé",
    "vi": "hộp màu (hộp giấy in màu)",
    "trap": "彩 cǎi thanh 3; 彩盒 là hộp bán lẻ in màu, khác 外箱 (thùng ngoài).",
    "tone": "3-2"
  },
  {
    "id": "goi_v009",
    "zone": "goi",
    "zh": "纸盒",
    "pinyin": "zhǐ hé",
    "vi": "hộp giấy",
    "trap": "纸 zhǐ thanh 3; hai âm 3-2.",
    "tone": "3-2"
  },
  {
    "id": "goi_v010",
    "zone": "goi",
    "zh": "瓦楞纸",
    "pinyin": "wǎ léng zhǐ",
    "vi": "giấy gợn sóng (carton lượn sóng)",
    "trap": "楞 ở đây đọc léng; 瓦 wǎ thanh 3 (ngói), đừng đọc wà.",
    "tone": "3-2-3"
  },
  {
    "id": "goi_v011",
    "zone": "goi",
    "zh": "纸箱",
    "pinyin": "zhǐ xiāng",
    "vi": "thùng giấy, thùng carton",
    "trap": "箱 xiāng thanh 1; đừng đọc xiàng như 向.",
    "tone": "3-1"
  },
  {
    "id": "goi_v012",
    "zone": "goi",
    "zh": "外箱",
    "pinyin": "wài xiāng",
    "vi": "thùng ngoài (thùng carton lớn)",
    "trap": "外 wài thanh 4; đối lập với 内盒 (hộp trong).",
    "tone": "4-1"
  },
  {
    "id": "goi_v013",
    "zone": "goi",
    "zh": "内盒",
    "pinyin": "nèi hé",
    "vi": "hộp trong",
    "trap": "内 nèi thanh 4; đừng đọc nà như 那.",
    "tone": "4-2"
  },
  {
    "id": "goi_v014",
    "zone": "goi",
    "zh": "封箱",
    "pinyin": "fēng xiāng",
    "vi": "dán kín thùng",
    "trap": "封 fēng thanh 1; đừng nhầm với 风 fēng (gió) cùng âm khác chữ.",
    "tone": "1-1"
  },
  {
    "id": "goi_v015",
    "zone": "goi",
    "zh": "胶带",
    "pinyin": "jiāo dài",
    "vi": "băng keo",
    "trap": "胶 jiāo thanh 1; 带 dài thanh 4; khác 打包带 (dây đai).",
    "tone": "1-4"
  },
  {
    "id": "goi_v016",
    "zone": "goi",
    "zh": "封口",
    "pinyin": "fēng kǒu",
    "vi": "dán/hàn kín miệng",
    "trap": "口 kǒu thanh 3; 封口 dùng cho cả túi lẫn vỉ nhựa.",
    "tone": "1-3"
  },
  {
    "id": "goi_v017",
    "zone": "goi",
    "zh": "热封",
    "pinyin": "rè fēng",
    "vi": "hàn nhiệt",
    "trap": "热 rè thanh 4; 热封 là hàn nhiệt cho mép vỉ/túi nhựa.",
    "tone": "4-1"
  },
  {
    "id": "goi_v018",
    "zone": "goi",
    "zh": "切边",
    "pinyin": "qiē biān",
    "vi": "cắt mép, xén viền",
    "trap": "切 ở đây đọc qiē (cắt), không đọc qiè như 一切.",
    "tone": "1-1"
  },
  {
    "id": "goi_v019",
    "zone": "goi",
    "zh": "模具",
    "pinyin": "mó jù",
    "vi": "khuôn",
    "trap": "模 ở đây đọc mó (khuôn), không đọc mú; 具 jù thanh 4.",
    "tone": "2-4"
  },
  {
    "id": "goi_v020",
    "zone": "goi",
    "zh": "对位",
    "pinyin": "duì wèi",
    "vi": "căn đúng vị trí",
    "trap": "对 duì thanh 4 và 位 wèi thanh 4; thường dùng khi đặt sản phẩm vào khuôn.",
    "tone": "4-4"
  },
  {
    "id": "goi_v021",
    "zone": "goi",
    "zh": "贴歪",
    "pinyin": "tiē wāi",
    "vi": "dán lệch, dán xiên",
    "trap": "歪 wāi thanh 1; 贴歪 là bổ ngữ kết quả chỉ việc dán bị lệch.",
    "tone": "1-1"
  },
  {
    "id": "goi_v022",
    "zone": "goi",
    "zh": "偏",
    "pinyin": "piān",
    "vi": "lệch, nghiêng",
    "trap": "偏 piān thanh 1; dùng 偏 cho lệch về một phía, 歪 cho xiên méo.",
    "tone": "1"
  },
  {
    "id": "goi_v023",
    "zone": "goi",
    "zh": "脱落",
    "pinyin": "tuō luò",
    "vi": "bong ra, tuột ra",
    "trap": "脱 tuō thanh 1; 落 ở đây đọc luò (rơi), không đọc là hay lào.",
    "tone": "1-4"
  },
  {
    "id": "goi_v024",
    "zone": "goi",
    "zh": "标签",
    "pinyin": "biāo qiān",
    "vi": "nhãn, tem nhãn",
    "trap": "签 qiān thanh 1, đừng đọc qiàn; 标 biāo thanh 1.",
    "tone": "1-1"
  },
  {
    "id": "goi_v025",
    "zone": "goi",
    "zh": "贴标",
    "pinyin": "tiē biāo",
    "vi": "dán nhãn",
    "trap": "贴 tiē thanh 1; đừng đọc tiè hay tiě.",
    "tone": "1-1"
  },
  {
    "id": "goi_v026",
    "zone": "goi",
    "zh": "不干胶",
    "pinyin": "bù gān jiāo",
    "vi": "decal dán (nhãn tự dính)",
    "trap": "不 đứng trước thanh 1 vẫn đọc bù; 干 ở đây đọc gān (khô), nghĩa gốc là 'keo không khô'.",
    "tone": "4-1-1"
  },
  {
    "id": "goi_v027",
    "zone": "goi",
    "zh": "条码",
    "pinyin": "tiáo mǎ",
    "vi": "mã vạch",
    "trap": "条 tiáo thanh 2; 码 mǎ thanh 3; chữ 码 còn dùng trong 号码, 二维码.",
    "tone": "2-3"
  },
  {
    "id": "goi_v028",
    "zone": "goi",
    "zh": "扫码",
    "pinyin": "sǎo mǎ",
    "vi": "quét mã",
    "trap": "扫 sǎo thanh 3 (quét); hai thanh 3 liền nhau: sǎo → sáo khi nói nhanh.",
    "tone": "3-3"
  },
  {
    "id": "goi_v029",
    "zone": "goi",
    "zh": "扫描枪",
    "pinyin": "sǎo miáo qiāng",
    "vi": "súng quét mã vạch",
    "trap": "描 miáo thanh 2; 枪 qiāng thanh 1; âm 3-2-1.",
    "tone": "3-2-1"
  },
  {
    "id": "goi_v030",
    "zone": "goi",
    "zh": "二维码",
    "pinyin": "èr wéi mǎ",
    "vi": "mã QR",
    "trap": "维 wéi thanh 2; 二 èr thanh 4; đừng đọc wèi.",
    "tone": "4-2-3"
  },
  {
    "id": "goi_v031",
    "zone": "goi",
    "zh": "序列号",
    "pinyin": "xù liè hào",
    "vi": "số seri",
    "trap": "序 xù thanh 4; 列 liè thanh 4; 号 hào thanh 4; ba thanh 4 liên tiếp.",
    "tone": "4-4-4"
  },
  {
    "id": "goi_v032",
    "zone": "goi",
    "zh": "批号",
    "pinyin": "pī hào",
    "vi": "số lô",
    "trap": "批 pī thanh 1; 一批 là một lô hàng.",
    "tone": "1-4"
  },
  {
    "id": "goi_v033",
    "zone": "goi",
    "zh": "生产日期",
    "pinyin": "shēng chǎn rì qī",
    "vi": "ngày sản xuất",
    "trap": "日 rì thanh 4, đọc cuộn lưỡi; 期 qī thanh 1.",
    "tone": "1-3-4-1"
  },
  {
    "id": "goi_v034",
    "zone": "goi",
    "zh": "保质期",
    "pinyin": "bǎo zhì qī",
    "vi": "hạn sử dụng, thời hạn bảo quản",
    "trap": "保 bǎo thanh 3; 质 zhì thanh 4; khác 有效期 (hạn hiệu lực).",
    "tone": "3-4-1"
  },
  {
    "id": "goi_v035",
    "zone": "goi",
    "zh": "产地",
    "pinyin": "chǎn dì",
    "vi": "nơi sản xuất, xuất xứ",
    "trap": "产 chǎn thanh 3; 地 ở đây đọc dì (nơi chốn).",
    "tone": "3-4"
  },
  {
    "id": "goi_v036",
    "zone": "goi",
    "zh": "中国制造",
    "pinyin": "zhōng guó zhì zào",
    "vi": "sản xuất tại Trung Quốc (Made in China)",
    "trap": "中 zhōng thanh 1; 制 zhì thanh 4; 造 zào thanh 4.",
    "tone": "1-2-4-4"
  },
  {
    "id": "goi_v037",
    "zone": "goi",
    "zh": "使用说明",
    "pinyin": "shǐ yòng shuō míng",
    "vi": "hướng dẫn sử dụng",
    "trap": "使 shǐ thanh 3; 用 yòng thanh 4; bốn âm 3-4-1-2.",
    "tone": "3-4-1-2"
  },
  {
    "id": "goi_v038",
    "zone": "goi",
    "zh": "手册",
    "pinyin": "shǒu cè",
    "vi": "cẩm nang, tập hướng dẫn",
    "trap": "册 cè thanh 4; đừng đọc cé.",
    "tone": "3-4"
  },
  {
    "id": "goi_v039",
    "zone": "goi",
    "zh": "清单",
    "pinyin": "qīng dān",
    "vi": "danh sách, bảng kê",
    "trap": "清 qīng thanh 1; 单 dān thanh 1 (không đọc shàn).",
    "tone": "1-1"
  },
  {
    "id": "goi_v040",
    "zone": "goi",
    "zh": "警告",
    "pinyin": "jǐng gào",
    "vi": "cảnh báo",
    "trap": "警 jǐng thanh 3; 告 gào thanh 4.",
    "tone": "3-4"
  },
  {
    "id": "goi_v041",
    "zone": "goi",
    "zh": "易碎",
    "pinyin": "yì suì",
    "vi": "dễ vỡ",
    "trap": "易 yì thanh 4; 碎 suì thanh 4; ghi trên thùng hàng dễ vỡ.",
    "tone": "4-4"
  },
  {
    "id": "goi_v042",
    "zone": "goi",
    "zh": "防潮",
    "pinyin": "fáng cháo",
    "vi": "chống ẩm",
    "trap": "防 fáng thanh 2; 潮 cháo thanh 2; hai thanh 2 liền nhau.",
    "tone": "2-2"
  },
  {
    "id": "goi_v043",
    "zone": "goi",
    "zh": "向上",
    "pinyin": "xiàng shàng",
    "vi": "hướng lên trên",
    "trap": "向 xiàng thanh 4; ký hiệu mũi tên lên trên thùng hàng.",
    "tone": "4-4"
  },
  {
    "id": "goi_v044",
    "zone": "goi",
    "zh": "轻放",
    "pinyin": "qīng fàng",
    "vi": "đặt nhẹ",
    "trap": "轻 qīng thanh 1; 放 fàng thanh 4; đi với 小心 thành 小心轻放.",
    "tone": "1-4"
  },
  {
    "id": "goi_v045",
    "zone": "goi",
    "zh": "装箱",
    "pinyin": "zhuāng xiāng",
    "vi": "xếp hàng vào thùng",
    "trap": "装 zhuāng thanh 1; khác 封箱 (dán kín thùng sau khi xếp).",
    "tone": "1-1"
  },
  {
    "id": "goi_v046",
    "zone": "goi",
    "zh": "装箱单",
    "pinyin": "zhuāng xiāng dān",
    "vi": "phiếu đóng gói (packing list)",
    "trap": "单 dān thanh 1; 装箱单 là danh sách hàng trong từng thùng.",
    "tone": "1-1-1"
  },
  {
    "id": "goi_v047",
    "zone": "goi",
    "zh": "数量",
    "pinyin": "shù liàng",
    "vi": "số lượng",
    "trap": "数 ở đây đọc shù (số lượng), không đọc shǔ (đếm).",
    "tone": "4-4"
  },
  {
    "id": "goi_v048",
    "zone": "goi",
    "zh": "毛重",
    "pinyin": "máo zhòng",
    "vi": "trọng lượng cả bì",
    "trap": "毛 máo thanh 2; 重 zhòng thanh 4 (nặng).",
    "tone": "2-4"
  },
  {
    "id": "goi_v049",
    "zone": "goi",
    "zh": "净重",
    "pinyin": "jìng zhòng",
    "vi": "trọng lượng tịnh",
    "trap": "净 jìng thanh 4; đối lập với 毛重.",
    "tone": "4-4"
  },
  {
    "id": "goi_v050",
    "zone": "goi",
    "zh": "尺寸",
    "pinyin": "chǐ cùn",
    "vi": "kích thước",
    "trap": "尺 chǐ thanh 3; 寸 cùn thanh 4; đừng đọc cùng.",
    "tone": "3-4"
  },
  {
    "id": "goi_v051",
    "zone": "goi",
    "zh": "箱唛",
    "pinyin": "xiāng mài",
    "vi": "ký mã hiệu thùng (shipping mark)",
    "trap": "唛 mài thanh 4 (chữ phiên âm từ 'mark'); không đọc mà.",
    "tone": "1-4"
  },
  {
    "id": "goi_v052",
    "zone": "goi",
    "zh": "打包",
    "pinyin": "dǎ bāo",
    "vi": "đóng gói, bó kiện",
    "trap": "打 dǎ thanh 3; 打包 vừa là đóng gói hàng vừa là mang đồ ăn về.",
    "tone": "3-1"
  },
  {
    "id": "goi_v053",
    "zone": "goi",
    "zh": "打包带",
    "pinyin": "dǎ bāo dài",
    "vi": "dây đai đóng kiện",
    "trap": "带 dài thanh 4; 打包带 là dây đai nhựa buộc kiện hàng.",
    "tone": "3-1-4"
  },
  {
    "id": "goi_v054",
    "zone": "goi",
    "zh": "托盘",
    "pinyin": "tuō pán",
    "vi": "pallet, tấm nâng hàng",
    "trap": "托 tuō thanh 1; 盘 pán thanh 2; âm 1-2.",
    "tone": "1-2"
  },
  {
    "id": "goi_v055",
    "zone": "goi",
    "zh": "叉车",
    "pinyin": "chā chē",
    "vi": "xe nâng",
    "trap": "叉 chā thanh 1; đừng đọc chà.",
    "tone": "1-1"
  },
  {
    "id": "goi_v056",
    "zone": "goi",
    "zh": "缠绕膜",
    "pinyin": "chán rào mó",
    "vi": "màng quấn pallet (màng PE)",
    "trap": "缠 chán thanh 2; 绕 rào thanh 4; 膜 mó thanh 2.",
    "tone": "2-4-2"
  },
  {
    "id": "goi_v057",
    "zone": "goi",
    "zh": "出货",
    "pinyin": "chū huò",
    "vi": "xuất hàng",
    "trap": "出 chū thanh 1; 货 huò thanh 4; trái nghĩa 进货 jìnhuò.",
    "tone": "1-4"
  },
  {
    "id": "goi_v058",
    "zone": "goi",
    "zh": "发货",
    "pinyin": "fā huò",
    "vi": "gửi hàng, giao hàng",
    "trap": "发 fā thanh 1; 发货 nhấn vào hành động gửi đi, 出货 nhấn vào việc đưa ra khỏi kho.",
    "tone": "1-4"
  },
  {
    "id": "goi_v059",
    "zone": "goi",
    "zh": "订单",
    "pinyin": "dìng dān",
    "vi": "đơn đặt hàng",
    "trap": "订 dìng thanh 4; 单 dān thanh 1.",
    "tone": "4-1"
  },
  {
    "id": "goi_v060",
    "zone": "goi",
    "zh": "客户",
    "pinyin": "kè hù",
    "vi": "khách hàng",
    "trap": "客 kè thanh 4; 户 hù thanh 4; đừng đọc kě.",
    "tone": "4-4"
  },
  {
    "id": "goi_v061",
    "zone": "goi",
    "zh": "装柜",
    "pinyin": "zhuāng guì",
    "vi": "xếp hàng vào container",
    "trap": "柜 guì thanh 4; 装柜 là xếp hàng lên container.",
    "tone": "1-4"
  },
  {
    "id": "goi_v062",
    "zone": "goi",
    "zh": "集装箱",
    "pinyin": "jí zhuāng xiāng",
    "vi": "container",
    "trap": "集 jí thanh 2; ba âm tiết 2-1-1.",
    "tone": "2-1-1"
  },
  {
    "id": "goi_v063",
    "zone": "goi",
    "zh": "签收",
    "pinyin": "qiān shōu",
    "vi": "ký nhận",
    "trap": "签 qiān thanh 1; 收 shōu thanh 1; hai thanh 1 liền nhau.",
    "tone": "1-1"
  },
  {
    "id": "goi_v064",
    "zone": "goi",
    "zh": "核对",
    "pinyin": "hé duì",
    "vi": "đối chiếu, kiểm tra khớp",
    "trap": "核 hé thanh 2 (không đọc hú); 对 duì thanh 4.",
    "tone": "2-4"
  },
  {
    "id": "goi_v065",
    "zone": "goi",
    "zh": "漏装",
    "pinyin": "lòu zhuāng",
    "vi": "sót, quên không bỏ vào",
    "trap": "漏 lòu thanh 4; 漏装 = quên bỏ vào thùng/hộp.",
    "tone": "4-1"
  },
  {
    "id": "goi_v066",
    "zone": "goi",
    "zh": "错装",
    "pinyin": "cuò zhuāng",
    "vi": "bỏ nhầm, đóng sai",
    "trap": "错 cuò thanh 4; 错装 là bỏ sai loại, khác 漏装 là sót.",
    "tone": "4-1"
  },
  {
    "id": "goi_v067",
    "zone": "goi",
    "zh": "破损",
    "pinyin": "pò sǔn",
    "vi": "hư hỏng, rách vỡ",
    "trap": "破 pò thanh 4; 损 sǔn thanh 3.",
    "tone": "4-3"
  },
  {
    "id": "goi_v068",
    "zone": "goi",
    "zh": "压坏",
    "pinyin": "yā huài",
    "vi": "bị đè hỏng",
    "trap": "压 yā thanh 1; 坏 huài thanh 4; bổ ngữ kết quả 坏.",
    "tone": "1-4"
  },
  {
    "id": "goi_v069",
    "zone": "goi",
    "zh": "干燥剂",
    "pinyin": "gān zào jì",
    "vi": "gói hút ẩm",
    "trap": "干 ở đây đọc gān (khô); 燥 zào thanh 4; 剂 jì thanh 4.",
    "tone": "1-4-4"
  },
  {
    "id": "goi_v070",
    "zone": "goi",
    "zh": "气泡膜",
    "pinyin": "qì pào mó",
    "vi": "màng bọc xốp hơi",
    "trap": "泡 pào thanh 4; 膜 mó thanh 2; còn gọi là 泡泡膜.",
    "tone": "4-4-2"
  },
  {
    "id": "goi_v071",
    "zone": "goi",
    "zh": "珍珠棉",
    "pinyin": "zhēn zhū mián",
    "vi": "xốp PE (foam)",
    "trap": "棉 mián thanh 2; 珍珠 zhēnzhū là 'ngọc trai', chữ nghĩa theo hình dạng.",
    "tone": "1-1-2"
  },
  {
    "id": "goi_v072",
    "zone": "goi",
    "zh": "隔板",
    "pinyin": "gé bǎn",
    "vi": "vách ngăn, tấm chia",
    "trap": "隔 gé thanh 2; 板 bǎn thanh 3; âm 2-3.",
    "tone": "2-3"
  },
  {
    "id": "goi_v073",
    "zone": "goi",
    "zh": "封条",
    "pinyin": "fēng tiáo",
    "vi": "niêm phong, tem niêm phong",
    "trap": "条 tiáo thanh 2; 封条 dán trên miệng thùng hoặc cửa container.",
    "tone": "1-2"
  },
  {
    "id": "goi_v074",
    "zone": "goi",
    "zh": "抽检",
    "pinyin": "chōu jiǎn",
    "vi": "kiểm tra lấy mẫu",
    "trap": "抽 chōu thanh 1; 检 jiǎn thanh 3; khác 全检 (kiểm toàn bộ).",
    "tone": "1-3"
  },
  {
    "id": "goi_v075",
    "zone": "goi",
    "zh": "盖章",
    "pinyin": "gài zhāng",
    "vi": "đóng dấu",
    "trap": "盖 gài thanh 4; 章 zhāng thanh 1; 盖 còn nghĩa 'đậy'.",
    "tone": "4-1"
  },
  {
    "id": "goi_v076",
    "zone": "goi",
    "zh": "撕开",
    "pinyin": "sī kāi",
    "vi": "xé ra, bóc ra",
    "trap": "撕 sī thanh 1; đừng đọc sǐ (chết).",
    "tone": "1-1"
  },
  {
    "id": "goi_v077",
    "zone": "goi",
    "zh": "配件包",
    "pinyin": "pèi jiàn bāo",
    "vi": "túi phụ kiện",
    "trap": "包 bāo thanh 1; 配件包 là túi gồm ốc vít, phụ kiện đi kèm.",
    "tone": "4-4-1"
  },
  {
    "id": "goi_v078",
    "zone": "goi",
    "zh": "物流",
    "pinyin": "wù liú",
    "vi": "logistics, vận chuyển",
    "trap": "物 wù thanh 4; 流 liú thanh 2.",
    "tone": "4-2"
  },
  {
    "id": "goi_v079",
    "zone": "goi",
    "zh": "快递",
    "pinyin": "kuài dì",
    "vi": "chuyển phát nhanh",
    "trap": "快 kuài thanh 4; 递 dì thanh 4.",
    "tone": "4-4"
  }
];

export const VOCAB_GOI_COUNT = VOCAB_GOI.length;

export default VOCAB_GOI;
