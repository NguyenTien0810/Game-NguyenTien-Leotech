// src/data/dialog_goi.js
// Xưởng Đóng Gói (zone: "goi") — mẫu câu + hội thoại.
// Khóa NPC (field `npc` / key của NPCS_GOI) giữ id theo manifest (vd "a-trang").
// `uid` / `npcUid` là định danh riêng toàn game (vd goi_trang, không trùng lap_trang).
// Mỗi mục: id (goi_*), zh, pinyin, vi, trap, tone (0 = thanh nhẹ).
// File độc lập: không import file cũ, không sửa manifest_data.js / dataLoader.js.

export const ZONE_GOI = "goi";

export const NPCS_GOI = {
  "a-trang": {
    "id": "a-trang",
    "uid": "goi_trang",
    "zone": "goi",
    "name_vi": "Chị Trang",
    "role_vi": "Trưởng khu đóng gói, phụ trách vỉ nhựa blister"
  },
  "a-nam": {
    "id": "a-nam",
    "uid": "goi_nam",
    "zone": "goi",
    "name_vi": "Anh Nam",
    "role_vi": "Phụ trách hộp màu và đối chiếu mẫu in"
  },
  "a-linh": {
    "id": "a-linh",
    "uid": "goi_linh",
    "zone": "goi",
    "name_vi": "Chị Linh",
    "role_vi": "Phụ trách dán tem nhãn"
  },
  "a-phuc": {
    "id": "a-phuc",
    "uid": "goi_phuc",
    "zone": "goi",
    "name_vi": "Anh Phúc",
    "role_vi": "Phụ trách quét mã vạch"
  },
  "a-thu": {
    "id": "a-thu",
    "uid": "goi_thu",
    "zone": "goi",
    "name_vi": "Chị Thu",
    "role_vi": "Phụ trách hướng dẫn sử dụng và cảnh báo"
  },
  "a-dat": {
    "id": "a-dat",
    "uid": "goi_dat",
    "zone": "goi",
    "name_vi": "Anh Đạt",
    "role_vi": "Phụ trách đóng thùng carton"
  },
  "a-hieu": {
    "id": "a-hieu",
    "uid": "goi_hieu",
    "zone": "goi",
    "name_vi": "Anh Hiếu",
    "role_vi": "Phụ trách xuất hàng và giao nhận"
  }
};

export const SENTENCES_GOI = [
  {
    "id": "goi_s001",
    "zone": "goi",
    "zh": "请把产品放进吸塑盒。",
    "pinyin": "Qǐng bǎ chǎn pǐn fàng jìn xī sù hé.",
    "vi": "Hãy đặt sản phẩm vào khay nhựa blister.",
    "trap": "Cấu trúc 把 + tân ngữ + động từ + 进; 塑 đọc sù, không đọc shuò.",
    "tone": "3-3-3-3-4-4-1-4-2"
  },
  {
    "id": "goi_s002",
    "zone": "goi",
    "zh": "吸塑边缘要切整齐。",
    "pinyin": "Xī sù biān yuán yào qiē zhěng qí.",
    "vi": "Mép vỉ nhựa phải cắt cho gọn.",
    "trap": "切 đọc qiē (cắt); 整齐 zhěngqí nghĩa là gọn, đều.",
    "tone": "1-4-1-2-4-1-3-2"
  },
  {
    "id": "goi_s003",
    "zone": "goi",
    "zh": "热封的时候别用手碰。",
    "pinyin": "Rè fēng de shí hou bié yòng shǒu pèng.",
    "vi": "Lúc hàn nhiệt đừng dùng tay chạm vào.",
    "trap": "别 + động từ nghĩa là 'đừng'; 时候 đọc shíhou (hou nhẹ).",
    "tone": "4-1-0-2-0-2-4-3-4"
  },
  {
    "id": "goi_s004",
    "zone": "goi",
    "zh": "这个泡壳有点变形。",
    "pinyin": "Zhè ge pào ké yǒu diǎn biàn xíng.",
    "vi": "Vỏ blister này hơi bị biến dạng.",
    "trap": "有点 + tính từ/động từ chỉ điều không mong muốn; 壳 đọc ké.",
    "tone": "4-0-4-2-3-3-4-2"
  },
  {
    "id": "goi_s005",
    "zone": "goi",
    "zh": "彩盒的颜色不对。",
    "pinyin": "Cǎi hé de yán sè bú duì.",
    "vi": "Màu của hộp màu không đúng.",
    "trap": "不对 đọc bú duì (bù đổi thành bú trước thanh 4); 颜色 đọc yánsè.",
    "tone": "3-2-0-2-4-2-4"
  },
  {
    "id": "goi_s006",
    "zone": "goi",
    "zh": "请核对一下产品型号。",
    "pinyin": "Qǐng hé duì yí xià chǎn pǐn xíng hào.",
    "vi": "Hãy đối chiếu lại mã sản phẩm.",
    "trap": "一下 đọc yíxià; 请核对 là cách nhờ lịch sự.",
    "tone": "3-2-4-2-4-3-3-2-4"
  },
  {
    "id": "goi_s007",
    "zone": "goi",
    "zh": "标签要贴在盒子的背面。",
    "pinyin": "Biāo qiān yào tiē zài hé zi de bèi miàn.",
    "vi": "Nhãn phải dán ở mặt sau của hộp.",
    "trap": "贴在 + nơi chốn; 盒子 đọc hézi (子 nhẹ).",
    "tone": "1-1-4-1-4-2-0-0-4-4"
  },
  {
    "id": "goi_s008",
    "zone": "goi",
    "zh": "这张标签贴歪了。",
    "pinyin": "Zhè zhāng biāo qiān tiē wāi le.",
    "vi": "Tem nhãn này dán lệch rồi.",
    "trap": "张 là lượng từ cho vật phẳng như tem, giấy; 歪 đọc wāi.",
    "tone": "4-1-1-1-1-1-0"
  },
  {
    "id": "goi_s009",
    "zone": "goi",
    "zh": "生产日期印在右下角。",
    "pinyin": "Shēng chǎn rì qī yìn zài yòu xià jiǎo.",
    "vi": "Ngày sản xuất in ở góc dưới bên phải.",
    "trap": "角 đọc jiǎo (góc), không đọc jué; 印在 + vị trí.",
    "tone": "1-3-4-1-4-4-4-4-3"
  },
  {
    "id": "goi_s010",
    "zone": "goi",
    "zh": "保质期是两年。",
    "pinyin": "Bǎo zhì qī shì liǎng nián.",
    "vi": "Hạn sử dụng là hai năm.",
    "trap": "Chữ 两 dùng trước lượng từ/đơn vị, không dùng 二 ở đây; 保质期 đọc bǎozhìqī.",
    "tone": "3-4-1-4-3-2"
  },
  {
    "id": "goi_s011",
    "zone": "goi",
    "zh": "条码扫不出来。",
    "pinyin": "Tiáo mǎ sǎo bu chū lái.",
    "vi": "Mã vạch không quét ra được.",
    "trap": "扫不出来 là bổ ngữ khả năng phủ định; bu đọc nhẹ.",
    "tone": "2-3-3-0-1-2"
  },
  {
    "id": "goi_s012",
    "zone": "goi",
    "zh": "请用扫描枪扫一下二维码。",
    "pinyin": "Qǐng yòng sǎo miáo qiāng sǎo yí xià èr wéi mǎ.",
    "vi": "Hãy dùng súng quét để quét mã QR.",
    "trap": "用 + công cụ + động từ; 扫一下 đọc sǎo yíxià.",
    "tone": "3-4-3-2-1-3-2-4-4-2-3"
  },
  {
    "id": "goi_s013",
    "zone": "goi",
    "zh": "序列号不能重复。",
    "pinyin": "Xù liè hào bù néng chóng fù.",
    "vi": "Số seri không được trùng lặp.",
    "trap": "重复 đọc chóngfù (重 chóng); 不能 đọc bù néng.",
    "tone": "4-4-4-4-2-2-4"
  },
  {
    "id": "goi_s014",
    "zone": "goi",
    "zh": "批号和订单要一致。",
    "pinyin": "Pī hào hé dìng dān yào yí zhì.",
    "vi": "Số lô và đơn hàng phải khớp nhau.",
    "trap": "一致 đọc yízhì (一 trước thanh 4 là yí); 和 đọc hé.",
    "tone": "1-4-2-4-1-4-2-4"
  },
  {
    "id": "goi_s015",
    "zone": "goi",
    "zh": "每个盒子里放一份说明书。",
    "pinyin": "Měi ge hé zi lǐ fàng yí fèn shuō míng shū.",
    "vi": "Mỗi hộp để một bản hướng dẫn.",
    "trap": "份 là lượng từ cho tài liệu; 一份 đọc yí fèn; 每个 ge nhẹ.",
    "tone": "3-0-2-0-3-4-2-4-1-2-1"
  },
  {
    "id": "goi_s016",
    "zone": "goi",
    "zh": "说明书要放在产品上面。",
    "pinyin": "Shuō míng shū yào fàng zài chǎn pǐn shàng miàn.",
    "vi": "Sách hướng dẫn phải đặt phía trên sản phẩm.",
    "trap": "上面 đọc shàngmiàn; 放在 + vị trí.",
    "tone": "1-2-1-4-4-4-3-3-4-4"
  },
  {
    "id": "goi_s017",
    "zone": "goi",
    "zh": "警告标志必须印清楚。",
    "pinyin": "Jǐng gào biāo zhì bì xū yìn qīng chu.",
    "vi": "Biểu tượng cảnh báo bắt buộc phải in rõ.",
    "trap": "必须 đọc bìxū (须 xū thanh 1); 清楚 đọc qīngchu (chu nhẹ).",
    "tone": "3-4-1-4-4-1-4-1-0"
  },
  {
    "id": "goi_s018",
    "zone": "goi",
    "zh": "这批货要出口。",
    "pinyin": "Zhè pī huò yào chū kǒu.",
    "vi": "Lô hàng này sẽ xuất khẩu.",
    "trap": "批 là lượng từ cho lô hàng; 出口 đọc chūkǒu (xuất khẩu).",
    "tone": "4-1-4-4-1-3"
  },
  {
    "id": "goi_s019",
    "zone": "goi",
    "zh": "一个外箱装十二个盒子。",
    "pinyin": "Yí ge wài xiāng zhuāng shí èr ge hé zi.",
    "vi": "Một thùng ngoài chứa mười hai hộp.",
    "trap": "一个 đọc yí ge; 十二 đọc shí'èr, không nối thành shíér.",
    "tone": "2-0-4-1-1-2-4-0-2-0"
  },
  {
    "id": "goi_s020",
    "zone": "goi",
    "zh": "箱子底下要垫一块隔板。",
    "pinyin": "Xiāng zi dǐ xià yào diàn yí kuài gé bǎn.",
    "vi": "Dưới đáy thùng phải lót một tấm vách ngăn.",
    "trap": "垫 diàn là lót; 一块 đọc yí kuài; 箱子 đọc xiāngzi.",
    "tone": "1-0-3-4-4-4-2-4-2-3"
  },
  {
    "id": "goi_s021",
    "zone": "goi",
    "zh": "易碎品要小心轻放。",
    "pinyin": "Yì suì pǐn yào xiǎo xīn qīng fàng.",
    "vi": "Hàng dễ vỡ phải đặt nhẹ cẩn thận.",
    "trap": "易 đọc yì (dễ); 小心 đọc xiǎoxīn.",
    "tone": "4-4-3-4-3-1-1-4"
  },
  {
    "id": "goi_s022",
    "zone": "goi",
    "zh": "这面朝上，别放反。",
    "pinyin": "Zhè miàn cháo shàng, bié fàng fǎn.",
    "vi": "Mặt này hướng lên, đừng đặt ngược.",
    "trap": "朝 đọc cháo (hướng về); 放反 là bổ ngữ kết quả 'đặt ngược'.",
    "tone": "4-4-2-4-2-4-3"
  },
  {
    "id": "goi_s023",
    "zone": "goi",
    "zh": "请放一包干燥剂。",
    "pinyin": "Qǐng fàng yì bāo gān zào jì.",
    "vi": "Hãy bỏ một gói hút ẩm vào.",
    "trap": "包 là lượng từ cho gói; 一包 đọc yì bāo (一 trước thanh 1).",
    "tone": "3-4-4-1-1-4-4"
  },
  {
    "id": "goi_s024",
    "zone": "goi",
    "zh": "封箱的胶带要贴紧。",
    "pinyin": "Fēng xiāng de jiāo dài yào tiē jǐn.",
    "vi": "Băng keo dán thùng phải dán chặt.",
    "trap": "贴紧 là bổ ngữ kết quả; 封箱的胶带 dùng 的 làm định ngữ.",
    "tone": "1-1-0-1-4-4-1-3"
  },
  {
    "id": "goi_s025",
    "zone": "goi",
    "zh": "打包带捆得太松了。",
    "pinyin": "Dǎ bāo dài kǔn de tài sōng le.",
    "vi": "Dây đai buộc quá lỏng rồi.",
    "trap": "捆 đọc kǔn (thanh 3); 得 nối bổ ngữ trạng thái; 太……了 nghĩa là 'quá'.",
    "tone": "3-1-4-3-0-4-1-0"
  },
  {
    "id": "goi_s026",
    "zone": "goi",
    "zh": "毛重和净重不一样。",
    "pinyin": "Máo zhòng hé jìng zhòng bù yí yàng.",
    "vi": "Trọng lượng cả bì và trọng lượng tịnh không giống nhau.",
    "trap": "不一样 đọc bù yí yàng (一 trước thanh 4 là yí); 和 đọc hé.",
    "tone": "2-4-2-4-4-4-2-4"
  },
  {
    "id": "goi_s027",
    "zone": "goi",
    "zh": "请把尺寸写在箱子上。",
    "pinyin": "Qǐng bǎ chǐ cùn xiě zài xiāng zi shàng.",
    "vi": "Hãy ghi kích thước lên thùng.",
    "trap": "尺寸 đọc chǐcùn; 写在 + vị trí; 把 + tân ngữ.",
    "tone": "3-3-3-4-3-4-1-0-4"
  },
  {
    "id": "goi_s028",
    "zone": "goi",
    "zh": "箱唛要贴在两个侧面。",
    "pinyin": "Xiāng mài yào tiē zài liǎng ge cè miàn.",
    "vi": "Ký mã hiệu phải dán ở hai mặt bên.",
    "trap": "唛 đọc mài; 两个 đọc liǎng ge; 侧面 đọc cèmiàn.",
    "tone": "1-4-4-1-4-3-0-4-4"
  },
  {
    "id": "goi_s029",
    "zone": "goi",
    "zh": "托盘上一共有几箱？",
    "pinyin": "Tuō pán shàng yí gòng yǒu jǐ xiāng?",
    "vi": "Trên pallet tổng cộng có mấy thùng?",
    "trap": "几 dùng hỏi số nhỏ (dưới mười); 一共 đọc yí gòng.",
    "tone": "1-2-4-2-4-3-3-1"
  },
  {
    "id": "goi_s030",
    "zone": "goi",
    "zh": "叉车来了，请让一下。",
    "pinyin": "Chā chē lái le, qǐng ràng yí xià.",
    "vi": "Xe nâng đến rồi, xin nhường đường một chút.",
    "trap": "让一下 là cách nhờ tránh đường; 一下 đọc yíxià.",
    "tone": "1-1-2-0-3-4-2-4"
  },
  {
    "id": "goi_s031",
    "zone": "goi",
    "zh": "出货单和实际数量对不上。",
    "pinyin": "Chū huò dān hé shí jì shù liàng duì bu shàng.",
    "vi": "Phiếu xuất hàng không khớp với số lượng thực tế.",
    "trap": "对不上 là bổ ngữ khả năng phủ định 'không khớp'; 数 đọc shù.",
    "tone": "1-4-1-2-2-4-4-4-4-0-4"
  },
  {
    "id": "goi_s032",
    "zone": "goi",
    "zh": "这箱漏装了一个配件。",
    "pinyin": "Zhè xiāng lòu zhuāng le yí ge pèi jiàn.",
    "vi": "Thùng này sót mất một phụ kiện.",
    "trap": "漏装 = quên không bỏ vào; 一个 đọc yí ge.",
    "tone": "4-1-4-1-0-2-0-4-4"
  },
  {
    "id": "goi_s033",
    "zone": "goi",
    "zh": "外箱有点破损，要换新的。",
    "pinyin": "Wài xiāng yǒu diǎn pò sǔn, yào huàn xīn de.",
    "vi": "Thùng ngoài hơi rách, phải đổi cái mới.",
    "trap": "新的 dùng 的 thay cho danh từ; 换 đọc huàn (đổi).",
    "tone": "4-1-3-3-4-3-4-4-1-0"
  },
  {
    "id": "goi_s034",
    "zone": "goi",
    "zh": "客户明天下午来验货。",
    "pinyin": "Kè hù míng tiān xià wǔ lái yàn huò.",
    "vi": "Khách hàng chiều mai đến kiểm hàng.",
    "trap": "验货 đọc yànhuò (kiểm hàng); 下午 đọc xiàwǔ.",
    "tone": "4-4-2-1-4-3-2-4-4"
  },
  {
    "id": "goi_s035",
    "zone": "goi",
    "zh": "货车到了，可以装柜了。",
    "pinyin": "Huò chē dào le, kě yǐ zhuāng guì le.",
    "vi": "Xe tải đến rồi, có thể xếp hàng lên container.",
    "trap": "可以 hai thanh 3 liền: kěyǐ → kéyǐ khi nói nhanh; 柜 đọc guì.",
    "tone": "4-1-4-0-3-3-1-4-0"
  },
  {
    "id": "goi_s036",
    "zone": "goi",
    "zh": "司机签收以后拍照留底。",
    "pinyin": "Sī jī qiān shōu yǐ hòu pāi zhào liú dǐ.",
    "vi": "Tài xế ký nhận xong thì chụp ảnh lưu lại.",
    "trap": "以后 đọc yǐhòu; 留底 là lưu bản gốc/bằng chứng.",
    "tone": "1-1-1-1-3-4-1-4-2-3"
  },
  {
    "id": "goi_s037",
    "zone": "goi",
    "zh": "请抽检五个成品。",
    "pinyin": "Qǐng chōu jiǎn wǔ ge chéng pǐn.",
    "vi": "Hãy kiểm tra lấy mẫu năm thành phẩm.",
    "trap": "抽检 đọc chōujiǎn; 五个 hai thanh 3 liền: wǔ ge (ge nhẹ).",
    "tone": "3-1-3-3-0-2-3"
  }
];

export const DIALOGS_GOI = [
  {
    "id": "goi_d01",
    "zone": "goi",
    "npc": "a-trang",
    "npcUid": "goi_trang",
    "zh": "吸塑包装",
    "pinyin": "xī sù bāo zhuāng",
    "vi": "Đóng vỉ nhựa (blister)",
    "trap": "Chú ý 塑 sù, 壳 ké và cấu trúc 把 + 放进.",
    "tone": "1-4-1-1",
    "scene": "Chị Trang hướng dẫn bạn đặt sản phẩm vào vỉ nhựa và hàn nhiệt.",
    "lines": [
      {
        "id": "goi_d01_l01",
        "speaker": "npc",
        "zh": "这批产品要用吸塑包装。",
        "pinyin": "Zhè pī chǎn pǐn yào yòng xī sù bāo zhuāng.",
        "vi": "Lô sản phẩm này phải đóng vỉ nhựa.",
        "trap": "批 là lượng từ cho lô hàng; 用 + phương tiện.",
        "tone": "4-1-3-3-4-4-1-4-1-1"
      },
      {
        "id": "goi_d01_l02",
        "speaker": "player",
        "zh": "我先把产品放进泡壳里，对吗？",
        "pinyin": "Wǒ xiān bǎ chǎn pǐn fàng jìn pào ké lǐ, duì ma?",
        "vi": "Tôi đặt sản phẩm vào vỉ trước, đúng không?",
        "trap": "放进……里 nghĩa là 'đặt vào trong'; 壳 đọc ké.",
        "tone": "3-1-3-3-3-4-4-4-2-3-4-0"
      },
      {
        "id": "goi_d01_l03",
        "speaker": "npc",
        "zh": "对，要对准模具的位置。",
        "pinyin": "Duì, yào duì zhǔn mó jù de wèi zhì.",
        "vi": "Đúng, phải căn đúng vị trí khuôn.",
        "trap": "模 đọc mó; 位置 đọc wèizhì.",
        "tone": "4-4-4-3-2-4-0-4-4"
      },
      {
        "id": "goi_d01_l04",
        "speaker": "player",
        "zh": "热封温度要调多少？",
        "pinyin": "Rè fēng wēn dù yào tiáo duō shao?",
        "vi": "Nhiệt độ hàn nhiệt cần chỉnh bao nhiêu?",
        "trap": "调 đọc tiáo (chỉnh); 多少 đọc duōshao.",
        "tone": "4-1-1-4-4-2-1-0"
      },
      {
        "id": "goi_d01_l05",
        "speaker": "npc",
        "zh": "一百八十度，别太高。",
        "pinyin": "Yì bǎi bā shí dù, bié tài gāo.",
        "vi": "Một trăm tám mươi độ, đừng cao quá.",
        "trap": "一百 đọc yì bǎi (一 trước thanh 3); 度 đọc dù.",
        "tone": "4-3-1-2-4-2-4-1"
      },
      {
        "id": "goi_d01_l06",
        "speaker": "player",
        "zh": "封口有点歪，要重做吗？",
        "pinyin": "Fēng kǒu yǒu diǎn wāi, yào chóng zuò ma?",
        "vi": "Mép hàn hơi lệch, có phải làm lại không?",
        "trap": "歪 đọc wāi (thanh 1); 重做 đọc chóng zuò.",
        "tone": "1-3-3-3-1-4-2-4-0"
      },
      {
        "id": "goi_d01_l07",
        "speaker": "npc",
        "zh": "歪得厉害就返工，轻微的可以过。",
        "pinyin": "Wāi de lì hai jiù fǎn gōng, qīng wēi de kě yǐ guò.",
        "vi": "Lệch nặng thì làm lại, lệch nhẹ thì cho qua.",
        "trap": "厉害 đọc lìhai; 轻微 đọc qīngwēi.",
        "tone": "1-0-4-0-4-3-1-1-1-0-3-3-4"
      },
      {
        "id": "goi_d01_l08",
        "speaker": "player",
        "zh": "明白，我再检查一遍。",
        "pinyin": "Míng bai, wǒ zài jiǎn chá yí biàn.",
        "vi": "Hiểu rồi, tôi kiểm tra lại một lượt.",
        "trap": "明白 đọc míngbai; 一遍 đọc yí biàn.",
        "tone": "2-0-3-4-3-2-2-4"
      }
    ]
  },
  {
    "id": "goi_d02",
    "zone": "goi",
    "npc": "a-nam",
    "npcUid": "goi_nam",
    "zh": "装入彩盒",
    "pinyin": "zhuāng rù cǎi hé",
    "vi": "Cho sản phẩm vào hộp màu",
    "trap": "Phân biệt 一样 yíyàng và 不一样 bù yí yàng; 彩盒 khác 外箱.",
    "tone": "1-4-3-2",
    "scene": "Anh Nam nhờ bạn đối chiếu màu hộp với mẫu rồi mới đóng hộp.",
    "lines": [
      {
        "id": "goi_d02_l01",
        "speaker": "npc",
        "zh": "彩盒的印刷颜色要和样品一样。",
        "pinyin": "Cǎi hé de yìn shuā yán sè yào hé yàng pǐn yí yàng.",
        "vi": "Màu in của hộp phải giống mẫu.",
        "trap": "和……一样 nghĩa là 'giống như'; 一样 đọc yí yàng.",
        "tone": "3-2-0-4-1-2-4-4-2-4-3-2-4"
      },
      {
        "id": "goi_d02_l02",
        "speaker": "player",
        "zh": "这个盒子颜色有点浅。",
        "pinyin": "Zhè ge hé zi yán sè yǒu diǎn qiǎn.",
        "vi": "Hộp này màu hơi nhạt.",
        "trap": "浅 đọc qiǎn (thanh 3), đối lập với 深 shēn.",
        "tone": "4-0-2-0-2-4-3-3-3"
      },
      {
        "id": "goi_d02_l03",
        "speaker": "npc",
        "zh": "拿样品来对比一下。",
        "pinyin": "Ná yàng pǐn lái duì bǐ yí xià.",
        "vi": "Lấy mẫu ra đối chiếu thử.",
        "trap": "拿……来 nghĩa là 'lấy ... đến'; 一下 đọc yíxià.",
        "tone": "2-4-3-2-4-3-2-4"
      },
      {
        "id": "goi_d02_l04",
        "speaker": "player",
        "zh": "确实不一样，要退回印刷厂吗？",
        "pinyin": "Què shí bù yí yàng, yào tuì huí yìn shuā chǎng ma?",
        "vi": "Đúng là khác, có phải trả về xưởng in không?",
        "trap": "确 đọc què; 不一样 đọc bù yí yàng; 厂 đọc chǎng.",
        "tone": "4-2-4-2-4-4-4-2-4-1-3-0"
      },
      {
        "id": "goi_d02_l05",
        "speaker": "npc",
        "zh": "先别退，我问一下组长。",
        "pinyin": "Xiān bié tuì, wǒ wèn yí xià zǔ zhǎng.",
        "vi": "Đừng trả vội, để tôi hỏi tổ trưởng.",
        "trap": "先别 + động từ nghĩa là 'khoan đã đừng'; 组长 đọc zǔzhǎng.",
        "tone": "1-2-4-3-4-2-4-3-3"
      },
      {
        "id": "goi_d02_l06",
        "speaker": "player",
        "zh": "盒子里的配件包放哪边？",
        "pinyin": "Hé zi lǐ de pèi jiàn bāo fàng nǎ biān?",
        "vi": "Túi phụ kiện trong hộp đặt bên nào?",
        "trap": "哪边 đọc nǎbiān (nǎ thanh 3); 配件包 đọc pèijiànbāo.",
        "tone": "2-0-3-0-4-4-1-4-3-1"
      },
      {
        "id": "goi_d02_l07",
        "speaker": "npc",
        "zh": "放左边，产品放右边。",
        "pinyin": "Fàng zuǒ biān, chǎn pǐn fàng yòu biān.",
        "vi": "Để bên trái, sản phẩm để bên phải.",
        "trap": "左 zuǒ thanh 3 và 右 yòu thanh 4; đừng nhầm hai chữ.",
        "tone": "4-3-1-3-3-4-4-1"
      },
      {
        "id": "goi_d02_l08",
        "speaker": "player",
        "zh": "好的，装好后我盖上盒盖。",
        "pinyin": "Hǎo de, zhuāng hǎo hòu wǒ gài shàng hé gài.",
        "vi": "Vâng, lắp xong tôi đậy nắp hộp.",
        "trap": "盖 đọc gài (đậy); 盖上 là bổ ngữ xu hướng.",
        "tone": "3-0-1-3-4-3-4-4-2-4"
      }
    ]
  },
  {
    "id": "goi_d03",
    "zone": "goi",
    "npc": "a-linh",
    "npcUid": "goi_linh",
    "zh": "贴标签",
    "pinyin": "tiē biāo qiān",
    "vi": "Dán tem nhãn",
    "trap": "Chú ý lượng từ 张 cho tem nhãn và âm 签 qiān.",
    "tone": "1-1-1",
    "scene": "Chị Linh chỉ bạn vị trí dán tem trên hộp và cách kiểm tra ngày sản xuất.",
    "lines": [
      {
        "id": "goi_d03_l01",
        "speaker": "npc",
        "zh": "每个彩盒都要贴一张标签。",
        "pinyin": "Měi ge cǎi hé dōu yào tiē yì zhāng biāo qiān.",
        "vi": "Mỗi hộp màu đều phải dán một tem nhãn.",
        "trap": "一张 đọc yì zhāng (一 trước thanh 1); 都 nghĩa là 'đều'.",
        "tone": "3-0-3-2-1-4-1-4-1-1-1"
      },
      {
        "id": "goi_d03_l02",
        "speaker": "player",
        "zh": "标签贴在哪个位置？",
        "pinyin": "Biāo qiān tiē zài nǎ ge wèi zhì?",
        "vi": "Tem nhãn dán ở vị trí nào?",
        "trap": "哪个 đọc nǎ ge (nǎ thanh 3); 位置 đọc wèizhì.",
        "tone": "1-1-1-4-3-0-4-4"
      },
      {
        "id": "goi_d03_l03",
        "speaker": "npc",
        "zh": "贴在盒子背面，右下角。",
        "pinyin": "Tiē zài hé zi bèi miàn, yòu xià jiǎo.",
        "vi": "Dán ở mặt sau hộp, góc dưới bên phải.",
        "trap": "背面 đọc bèimiàn (背 thanh 4); 角 đọc jiǎo.",
        "tone": "1-4-2-0-4-4-4-4-3"
      },
      {
        "id": "goi_d03_l04",
        "speaker": "player",
        "zh": "这张贴歪了，可以撕下来吗？",
        "pinyin": "Zhè zhāng tiē wāi le, kě yǐ sī xià lái ma?",
        "vi": "Tem này dán lệch rồi, có thể bóc ra không?",
        "trap": "撕 đọc sī (thanh 1); 可以 hai thanh 3 liền nhau.",
        "tone": "4-1-1-1-0-3-3-1-4-2-0"
      },
      {
        "id": "goi_d03_l05",
        "speaker": "npc",
        "zh": "不干胶撕了就不能再用。",
        "pinyin": "Bù gān jiāo sī le jiù bù néng zài yòng.",
        "vi": "Decal đã bóc thì không dùng lại được.",
        "trap": "不能 đọc bù néng; 再 zài nghĩa là 'lại' (làm thêm lần nữa).",
        "tone": "4-1-1-1-0-4-4-2-4-4"
      },
      {
        "id": "goi_d03_l06",
        "speaker": "player",
        "zh": "标签上有生产日期和批号。",
        "pinyin": "Biāo qiān shàng yǒu shēng chǎn rì qī hé pī hào.",
        "vi": "Trên tem có ngày sản xuất và số lô.",
        "trap": "日期 đọc rìqī; 和 đọc hé (và).",
        "tone": "1-1-4-3-1-3-4-1-2-1-4"
      },
      {
        "id": "goi_d03_l07",
        "speaker": "npc",
        "zh": "对，日期别印错了。",
        "pinyin": "Duì, rì qī bié yìn cuò le.",
        "vi": "Đúng, đừng in sai ngày.",
        "trap": "印错 là bổ ngữ kết quả 'in sai'; 别……了 nhắc đừng để xảy ra.",
        "tone": "4-4-1-2-4-4-0"
      },
      {
        "id": "goi_d03_l08",
        "speaker": "player",
        "zh": "我会逐个核对。",
        "pinyin": "Wǒ huì zhú gè hé duì.",
        "vi": "Tôi sẽ đối chiếu từng cái một.",
        "trap": "会 + động từ nói về ý định chắc chắn; 逐个 đọc zhúgè.",
        "tone": "3-4-2-4-2-4"
      }
    ]
  },
  {
    "id": "goi_d04",
    "zone": "goi",
    "npc": "a-phuc",
    "npcUid": "goi_phuc",
    "zh": "扫描条码",
    "pinyin": "sǎo miáo tiáo mǎ",
    "vi": "Quét mã vạch",
    "trap": "Chú ý 扫 sǎo thanh 3 và các bổ ngữ khả năng 扫不出来.",
    "tone": "3-2-2-3",
    "scene": "Anh Phúc kiểm tra mã vạch sau khi dán tem bằng súng quét.",
    "lines": [
      {
        "id": "goi_d04_l01",
        "speaker": "npc",
        "zh": "贴好标签以后，要扫一下条码。",
        "pinyin": "Tiē hǎo biāo qiān yǐ hòu, yào sǎo yí xià tiáo mǎ.",
        "vi": "Dán xong tem thì phải quét mã vạch một lượt.",
        "trap": "以后 đọc yǐhòu; 扫一下 đọc sǎo yíxià.",
        "tone": "1-3-1-1-3-4-4-3-2-4-2-3"
      },
      {
        "id": "goi_d04_l02",
        "speaker": "player",
        "zh": "扫描枪没有反应。",
        "pinyin": "Sǎo miáo qiāng méi yǒu fǎn yìng.",
        "vi": "Súng quét không có phản ứng.",
        "trap": "反应 đọc fǎnyìng; 没有 phủ định sự việc đã xảy ra.",
        "tone": "3-2-1-2-3-3-4"
      },
      {
        "id": "goi_d04_l03",
        "speaker": "npc",
        "zh": "可能条码印得太淡，扫不出来。",
        "pinyin": "Kě néng tiáo mǎ yìn de tài dàn, sǎo bu chū lái.",
        "vi": "Có thể mã vạch in quá nhạt nên quét không ra.",
        "trap": "可能 đọc kěnéng; 扫不出来 bu đọc nhẹ.",
        "tone": "3-2-2-3-4-0-4-4-3-0-1-2"
      },
      {
        "id": "goi_d04_l04",
        "speaker": "player",
        "zh": "换一张新的试试。",
        "pinyin": "Huàn yì zhāng xīn de shì shi.",
        "vi": "Đổi một tem mới thử xem.",
        "trap": "换 đọc huàn; 试试 chữ sau đọc nhẹ.",
        "tone": "4-4-1-1-0-4-0"
      },
      {
        "id": "goi_d04_l05",
        "speaker": "npc",
        "zh": "对，这次扫出来了。",
        "pinyin": "Duì, zhè cì sǎo chū lái le.",
        "vi": "Đúng rồi, lần này quét ra được.",
        "trap": "扫出来 là bổ ngữ xu hướng; 这次 đọc zhè cì.",
        "tone": "4-4-4-3-1-2-0"
      },
      {
        "id": "goi_d04_l06",
        "speaker": "player",
        "zh": "屏幕上的数字和标签一样吗？",
        "pinyin": "Píng mù shàng de shù zì hé biāo qiān yí yàng ma?",
        "vi": "Con số trên màn hình có giống tem nhãn không?",
        "trap": "屏幕 đọc píngmù; 数字 đọc shùzì (数 thanh 4).",
        "tone": "2-4-4-0-4-4-2-1-1-2-4-0"
      },
      {
        "id": "goi_d04_l07",
        "speaker": "npc",
        "zh": "一样，序列号也对得上。",
        "pinyin": "Yí yàng, xù liè hào yě duì de shàng.",
        "vi": "Giống, số seri cũng khớp.",
        "trap": "对得上 là bổ ngữ khả năng khẳng định 'khớp được'.",
        "tone": "2-4-4-4-4-3-4-0-4"
      },
      {
        "id": "goi_d04_l08",
        "speaker": "player",
        "zh": "好，那我可以装箱了。",
        "pinyin": "Hǎo, nà wǒ kě yǐ zhuāng xiāng le.",
        "vi": "Được, vậy tôi có thể xếp vào thùng rồi.",
        "trap": "那 đọc nà (thanh 4) nghĩa là 'vậy thì'; 装箱 đọc zhuāngxiāng.",
        "tone": "3-4-3-3-3-1-1-0"
      }
    ]
  },
  {
    "id": "goi_d05",
    "zone": "goi",
    "npc": "a-thu",
    "npcUid": "goi_thu",
    "zh": "放入说明书",
    "pinyin": "fàng rù shuō míng shū",
    "vi": "Cho hướng dẫn sử dụng vào hộp",
    "trap": "Chú ý lượng từ 份 fèn, 页 yè và biến điệu của 一.",
    "tone": "4-4-1-2-1",
    "scene": "Chị Thu kiểm tra bạn cho đúng bản hướng dẫn và cảnh báo vào từng hộp.",
    "lines": [
      {
        "id": "goi_d05_l01",
        "speaker": "npc",
        "zh": "每个盒子里都要放一份说明书。",
        "pinyin": "Měi ge hé zi lǐ dōu yào fàng yí fèn shuō míng shū.",
        "vi": "Mỗi hộp đều phải bỏ một bản hướng dẫn.",
        "trap": "一份 đọc yí fèn; 份 là lượng từ cho tài liệu.",
        "tone": "3-0-2-0-3-1-4-4-2-4-1-2-1"
      },
      {
        "id": "goi_d05_l02",
        "speaker": "player",
        "zh": "说明书有中文和英文两种。",
        "pinyin": "Shuō míng shū yǒu zhōng wén hé yīng wén liǎng zhǒng.",
        "vi": "Sách hướng dẫn có hai loại: tiếng Trung và tiếng Anh.",
        "trap": "两种 dùng 两 trước lượng từ; 种 đọc zhǒng (thanh 3).",
        "tone": "1-2-1-3-1-2-2-1-2-3-3"
      },
      {
        "id": "goi_d05_l03",
        "speaker": "npc",
        "zh": "出口的订单放英文版。",
        "pinyin": "Chū kǒu de dìng dān fàng yīng wén bǎn.",
        "vi": "Đơn xuất khẩu thì để bản tiếng Anh.",
        "trap": "出口 đọc chūkǒu; 版 đọc bǎn (thanh 3).",
        "tone": "1-3-0-4-1-4-1-2-3"
      },
      {
        "id": "goi_d05_l04",
        "speaker": "player",
        "zh": "这份说明书少了一页。",
        "pinyin": "Zhè fèn shuō míng shū shǎo le yí yè.",
        "vi": "Bản hướng dẫn này thiếu một trang.",
        "trap": "少了 + số lượng nghĩa là 'bị thiếu'; 一页 đọc yí yè.",
        "tone": "4-4-1-2-1-3-0-2-4"
      },
      {
        "id": "goi_d05_l05",
        "speaker": "npc",
        "zh": "缺页的不能用，放到一边。",
        "pinyin": "Quē yè de bù néng yòng, fàng dào yì biān.",
        "vi": "Bản thiếu trang không dùng được, để sang một bên.",
        "trap": "缺页的 dùng 的 thay cho danh từ; 一边 đọc yì biān.",
        "tone": "1-4-0-4-2-4-4-4-4-1"
      },
      {
        "id": "goi_d05_l06",
        "speaker": "player",
        "zh": "警告标志要印在第一页。",
        "pinyin": "Jǐng gào biāo zhì yào yìn zài dì yī yè.",
        "vi": "Biểu tượng cảnh báo phải in ở trang đầu.",
        "trap": "第一页 giữ nguyên yī thanh 1 trong số thứ tự; 标志 đọc biāozhì.",
        "tone": "3-4-1-4-4-4-4-4-1-4"
      },
      {
        "id": "goi_d05_l07",
        "speaker": "npc",
        "zh": "对，安全提示一定要看得清楚。",
        "pinyin": "Duì, ān quán tí shì yí dìng yào kàn de qīng chu.",
        "vi": "Đúng, phần nhắc nhở an toàn nhất định phải nhìn rõ.",
        "trap": "一定 đọc yí dìng; 看得清楚 là bổ ngữ khả năng 'nhìn rõ được'.",
        "tone": "4-1-2-2-4-2-4-4-4-0-1-0"
      },
      {
        "id": "goi_d05_l08",
        "speaker": "player",
        "zh": "我再检查一下版本。",
        "pinyin": "Wǒ zài jiǎn chá yí xià bǎn běn.",
        "vi": "Tôi kiểm tra lại phiên bản một lần nữa.",
        "trap": "版本 đọc bǎnběn (hai thanh 3 liền nhau); 一下 đọc yíxià.",
        "tone": "3-4-3-2-2-4-3-3"
      }
    ]
  },
  {
    "id": "goi_d06",
    "zone": "goi",
    "npc": "a-dat",
    "npcUid": "goi_dat",
    "zh": "装箱封箱",
    "pinyin": "zhuāng xiāng fēng xiāng",
    "vi": "Xếp thùng và dán thùng carton",
    "trap": "Phân biệt 装箱 (xếp hàng vào) và 封箱 (dán kín); 数 shǔ khi đếm.",
    "tone": "1-1-1-1",
    "scene": "Anh Đạt dạy bạn xếp hộp vào thùng carton, chèn xốp và dán băng keo.",
    "lines": [
      {
        "id": "goi_d06_l01",
        "speaker": "npc",
        "zh": "一个外箱装二十个彩盒。",
        "pinyin": "Yí ge wài xiāng zhuāng èr shí ge cǎi hé.",
        "vi": "Một thùng ngoài chứa hai mươi hộp màu.",
        "trap": "一个 đọc yí ge; 装 + số lượng + danh từ.",
        "tone": "2-0-4-1-1-4-2-0-3-2"
      },
      {
        "id": "goi_d06_l02",
        "speaker": "player",
        "zh": "箱子底部要不要垫隔板？",
        "pinyin": "Xiāng zi dǐ bù yào bu yào diàn gé bǎn?",
        "vi": "Đáy thùng có cần lót vách ngăn không?",
        "trap": "要不要 là câu hỏi chính phản; 底部 đọc dǐbù.",
        "tone": "1-0-3-4-4-0-4-4-2-3"
      },
      {
        "id": "goi_d06_l03",
        "speaker": "npc",
        "zh": "要垫，再放气泡膜防压。",
        "pinyin": "Yào diàn, zài fàng qì pào mó fáng yā.",
        "vi": "Cần lót, rồi cho màng xốp hơi vào để chống đè.",
        "trap": "再 + động từ chỉ bước tiếp theo; 防压 đọc fángyā.",
        "tone": "4-4-4-4-4-4-2-2-1"
      },
      {
        "id": "goi_d06_l04",
        "speaker": "player",
        "zh": "我数过了，一共二十个。",
        "pinyin": "Wǒ shǔ guò le, yí gòng èr shí ge.",
        "vi": "Tôi đếm rồi, tổng cộng hai mươi cái.",
        "trap": "数 đọc shǔ (đếm); 一共 đọc yí gòng.",
        "tone": "3-3-4-0-2-4-4-2-0"
      },
      {
        "id": "goi_d06_l05",
        "speaker": "npc",
        "zh": "放一包干燥剂，然后封箱。",
        "pinyin": "Fàng yì bāo gān zào jì, rán hòu fēng xiāng.",
        "vi": "Bỏ một gói hút ẩm, rồi dán kín thùng.",
        "trap": "一包 đọc yì bāo; 然后 đọc ránhòu.",
        "tone": "4-4-1-1-4-4-2-4-1-1"
      },
      {
        "id": "goi_d06_l06",
        "speaker": "player",
        "zh": "胶带要贴几道？",
        "pinyin": "Jiāo dài yào tiē jǐ dào?",
        "vi": "Băng keo phải dán mấy đường?",
        "trap": "几 hỏi số nhỏ; 道 là lượng từ cho đường dài, vệt.",
        "tone": "1-4-4-1-3-4"
      },
      {
        "id": "goi_d06_l07",
        "speaker": "npc",
        "zh": "贴三道，最后打包带捆一圈。",
        "pinyin": "Tiē sān dào, zuì hòu dǎ bāo dài kǔn yì quān.",
        "vi": "Dán ba đường, cuối cùng dùng dây đai buộc một vòng.",
        "trap": "最后 đọc zuìhòu; 一圈 đọc yì quān; 捆 đọc kǔn.",
        "tone": "1-1-4-4-4-3-1-4-3-4-1"
      },
      {
        "id": "goi_d06_l08",
        "speaker": "player",
        "zh": "箱唛我也一起贴上。",
        "pinyin": "Xiāng mài wǒ yě yì qǐ tiē shàng.",
        "vi": "Ký mã hiệu tôi cũng dán luôn.",
        "trap": "一起 đọc yìqǐ (一 trước thanh 3); 贴上 là bổ ngữ xu hướng.",
        "tone": "1-4-3-3-4-3-1-4"
      }
    ]
  },
  {
    "id": "goi_d07",
    "zone": "goi",
    "npc": "a-hieu",
    "npcUid": "goi_hieu",
    "zh": "出货交接",
    "pinyin": "chū huò jiāo jiē",
    "vi": "Xuất hàng và giao nhận",
    "trap": "Chú ý số lớn 一百二十 và phân biệt 漏装 (sót) với 错装 (bỏ nhầm).",
    "tone": "1-4-1-1",
    "scene": "Anh Hiếu cùng bạn đối chiếu phiếu xuất hàng trước khi xe đến lấy hàng.",
    "lines": [
      {
        "id": "goi_d07_l01",
        "speaker": "npc",
        "zh": "今天下午三点出货。",
        "pinyin": "Jīn tiān xià wǔ sān diǎn chū huò.",
        "vi": "Hôm nay ba giờ chiều xuất hàng.",
        "trap": "下午三点 nói giờ trước, rồi mới đến việc làm; 出货 đọc chūhuò.",
        "tone": "1-1-4-3-1-3-1-4"
      },
      {
        "id": "goi_d07_l02",
        "speaker": "player",
        "zh": "托盘已经码好了。",
        "pinyin": "Tuō pán yǐ jīng mǎ hǎo le.",
        "vi": "Pallet đã xếp xong rồi.",
        "trap": "码 đọc mǎ (xếp chồng); 已经……了 nhấn mạnh đã xong.",
        "tone": "1-2-3-1-3-3-0"
      },
      {
        "id": "goi_d07_l03",
        "speaker": "npc",
        "zh": "先核对出货单和箱数。",
        "pinyin": "Xiān hé duì chū huò dān hé xiāng shù.",
        "vi": "Trước hết đối chiếu phiếu xuất hàng với số thùng.",
        "trap": "核对 đọc héduì; 箱数 đọc xiāngshù (数 thanh 4).",
        "tone": "1-2-4-1-4-1-2-1-4"
      },
      {
        "id": "goi_d07_l04",
        "speaker": "player",
        "zh": "单子上写一百二十箱，实际一百一十九箱。",
        "pinyin": "Dān zi shàng xiě yì bǎi èr shí xiāng, shí jì yì bǎi yī shí jiǔ xiāng.",
        "vi": "Phiếu ghi 120 thùng, thực tế 119 thùng.",
        "trap": "一百 đọc yì bǎi; 一百一十九 chữ 一 giữa số giữ yī; 实际 đọc shíjì.",
        "tone": "1-0-4-3-4-3-4-2-1-2-4-4-3-1-2-3-1"
      },
      {
        "id": "goi_d07_l05",
        "speaker": "npc",
        "zh": "少了一箱，去查一下是不是漏装。",
        "pinyin": "Shǎo le yì xiāng, qù chá yí xià shì bu shì lòu zhuāng.",
        "vi": "Thiếu một thùng, đi kiểm xem có phải sót không.",
        "trap": "一箱 đọc yì xiāng; 漏装 là sót, không phải 错装.",
        "tone": "3-0-4-1-4-2-2-4-4-0-4-4-1"
      },
      {
        "id": "goi_d07_l06",
        "speaker": "player",
        "zh": "找到了，在质检区，忘了搬出来。",
        "pinyin": "Zhǎo dào le, zài zhì jiǎn qū, wàng le bān chū lái.",
        "vi": "Tìm thấy rồi, ở khu QC, quên chưa chuyển ra.",
        "trap": "找到 là bổ ngữ kết quả; 忘了 + động từ nghĩa là 'quên làm'; 区 đọc qū.",
        "tone": "3-4-0-4-4-3-1-4-0-1-1-2"
      },
      {
        "id": "goi_d07_l07",
        "speaker": "npc",
        "zh": "叉车把托盘送上货车，司机会签收。",
        "pinyin": "Chā chē bǎ tuō pán sòng shàng huò chē, sī jī huì qiān shōu.",
        "vi": "Xe nâng đưa pallet lên xe tải, tài xế sẽ ký nhận.",
        "trap": "送上 là bổ ngữ xu hướng; 司机 đọc sījī (cả hai thanh 1).",
        "tone": "1-1-3-1-2-4-4-4-1-1-1-4-1-1"
      },
      {
        "id": "goi_d07_l08",
        "speaker": "player",
        "zh": "签收单我拍照留底。",
        "pinyin": "Qiān shōu dān wǒ pāi zhào liú dǐ.",
        "vi": "Phiếu ký nhận tôi chụp ảnh lưu lại.",
        "trap": "拍照 đọc pāizhào; 留底 đọc liúdǐ.",
        "tone": "1-1-1-3-1-4-2-3"
      }
    ]
  }
];

export const DIALOG_GOI_BY_NPC = DIALOGS_GOI.reduce((acc, d) => {
  (acc[d.npc] = acc[d.npc] || []).push(d);
  return acc;
}, {});

export const DIALOG_GOI = {
  zone: ZONE_GOI,
  npcs: NPCS_GOI,
  sentences: SENTENCES_GOI,
  dialogs: DIALOGS_GOI,
  dialogsByNpc: DIALOG_GOI_BY_NPC,
};

export default DIALOG_GOI;
