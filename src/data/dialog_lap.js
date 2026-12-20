// src/data/dialog_lap.js
// Xưởng Lắp Ráp (zone: "lap") — mẫu câu + hội thoại.
// Khóa NPC (field `npc` / key của NPCS_LAP) giữ id theo manifest (vd "a-trang").
// `uid` / `npcUid` là định danh riêng toàn game (vd lap_trang, không trùng goi_trang).
// Mỗi mục: id (lap_*), zh, pinyin, vi, trap, tone (0 = thanh nhẹ).
// File độc lập: không import file cũ, không sửa manifest_data.js / dataLoader.js.

export const ZONE_LAP = "lap";

export const NPCS_LAP = {
  "a-trang": {
    "id": "a-trang",
    "uid": "lap_trang",
    "zone": "lap",
    "name_vi": "Chị Trang",
    "role_vi": "Trưởng khu lắp ráp, hướng dẫn lắp khớp robot"
  },
  "a-hung": {
    "id": "a-hung",
    "uid": "lap_hung",
    "zone": "lap",
    "name_vi": "Anh Hùng",
    "role_vi": "Thợ cả xử lý lỗi kẹt khớp"
  },
  "a-lan": {
    "id": "a-lan",
    "uid": "lap_lan",
    "zone": "lap",
    "name_vi": "Chị Lan",
    "role_vi": "Thủ kho phụ kiện"
  },
  "a-minh": {
    "id": "a-minh",
    "uid": "lap_minh",
    "zone": "lap",
    "name_vi": "Anh Minh",
    "role_vi": "Thợ siết ốc, kiểm tra độ chặt"
  },
  "a-tuan": {
    "id": "a-tuan",
    "uid": "lap_tuan",
    "zone": "lap",
    "name_vi": "Anh Tuấn",
    "role_vi": "Kỹ thuật viên thử độ bền"
  },
  "a-huong": {
    "id": "a-huong",
    "uid": "lap_huong",
    "zone": "lap",
    "name_vi": "Chị Hương",
    "role_vi": "Điều phối dây chuyền"
  },
  "a-khoa": {
    "id": "a-khoa",
    "uid": "lap_khoa",
    "zone": "lap",
    "name_vi": "Anh Khoa",
    "role_vi": "Nhân viên QC"
  }
};

export const SENTENCES_LAP = [
  {
    "id": "lap_s001",
    "zone": "lap",
    "zh": "这个关节装不进去。",
    "pinyin": "Zhè ge guān jié zhuāng bu jìn qù.",
    "vi": "Khớp này lắp không vào được.",
    "trap": "装不进去 là bổ ngữ khả năng phủ định: bu đọc nhẹ, không đọc bù.",
    "tone": "4-0-1-2-1-0-4-4"
  },
  {
    "id": "lap_s002",
    "zone": "lap",
    "zh": "请把螺丝拧紧。",
    "pinyin": "Qǐng bǎ luó sī nǐng jǐn.",
    "vi": "Hãy vặn chặt ốc vít.",
    "trap": "Cấu trúc 把 + tân ngữ + động từ + kết quả; 拧 nǐng thanh 3 chứ không phải níng.",
    "tone": "3-3-2-1-3-3"
  },
  {
    "id": "lap_s003",
    "zone": "lap",
    "zh": "这里卡住了。",
    "pinyin": "Zhè lǐ qiǎ zhù le.",
    "vi": "Chỗ này bị kẹt rồi.",
    "trap": "卡住 đọc qiǎzhù; 了 đứng cuối câu chỉ sự thay đổi trạng thái.",
    "tone": "4-3-3-4-0"
  },
  {
    "id": "lap_s004",
    "zone": "lap",
    "zh": "少了一个垫圈。",
    "pinyin": "Shǎo le yí ge diàn quān.",
    "vi": "Thiếu một cái long đền.",
    "trap": "一 đứng trước thanh 4 (个 gè) biến thành yí; 少了 + số lượng nghĩa là 'bị thiếu'.",
    "tone": "3-0-2-0-4-1"
  },
  {
    "id": "lap_s005",
    "zone": "lap",
    "zh": "说明书上没有这个配件。",
    "pinyin": "Shuō míng shū shàng méi yǒu zhè ge pèi jiàn.",
    "vi": "Trong sách hướng dẫn không có phụ kiện này.",
    "trap": "Dùng 没有 để phủ định sự tồn tại; 书上 nghĩa là 'ở trong/trên sách'.",
    "tone": "1-2-1-4-2-3-4-0-4-4"
  },
  {
    "id": "lap_s006",
    "zone": "lap",
    "zh": "螺丝有点松了。",
    "pinyin": "Luó sī yǒu diǎn sōng le.",
    "vi": "Ốc hơi lỏng rồi.",
    "trap": "有点 + tính từ diễn tả điều không như ý; khác 一点 yìdiǎn đứng sau tính từ.",
    "tone": "2-1-3-3-1-0"
  },
  {
    "id": "lap_s007",
    "zone": "lap",
    "zh": "把轴对准卡槽。",
    "pinyin": "Bǎ zhóu duì zhǔn qiǎ cáo.",
    "vi": "Căn trục vào đúng khe cài.",
    "trap": "对准 + nơi đến; 卡槽 có chữ 卡 đọc qiǎ.",
    "tone": "3-2-4-3-3-2"
  },
  {
    "id": "lap_s008",
    "zone": "lap",
    "zh": "转一下看看顺不顺畅。",
    "pinyin": "Zhuàn yí xià kàn kan shùn bu shùn chàng.",
    "vi": "Xoay thử xem có trơn không.",
    "trap": "转 đọc zhuàn; 一下 đọc yíxià (biến điệu); 顺不顺畅 là câu hỏi chính phản.",
    "tone": "4-2-4-4-0-4-0-4-4"
  },
  {
    "id": "lap_s009",
    "zone": "lap",
    "zh": "关节转起来有点卡顿。",
    "pinyin": "Guān jié zhuàn qǐ lái yǒu diǎn kǎ dùn.",
    "vi": "Khớp xoay lên hơi bị giật.",
    "trap": "起来 sau động từ chỉ bắt đầu/cảm nhận; 卡顿 đọc kǎdùn.",
    "tone": "1-2-4-3-2-3-3-3-4"
  },
  {
    "id": "lap_s010",
    "zone": "lap",
    "zh": "先涂一点润滑油。",
    "pinyin": "Xiān tú yì diǎn rùn huá yóu.",
    "vi": "Bôi chút dầu bôi trơn trước.",
    "trap": "一 trước thanh 3 (点 diǎn) vẫn đọc yì (thanh 4); 涂 tú thanh 2.",
    "tone": "1-2-4-3-4-2-2"
  },
  {
    "id": "lap_s011",
    "zone": "lap",
    "zh": "这个零件的公差太大了。",
    "pinyin": "Zhè ge líng jiàn de gōng chā tài dà le.",
    "vi": "Dung sai của chi tiết này quá lớn.",
    "trap": "太……了 nghĩa là 'quá'; 差 trong 公差 đọc chā.",
    "tone": "4-0-2-4-0-1-1-4-4-0"
  },
  {
    "id": "lap_s012",
    "zone": "lap",
    "zh": "间隙不能超过半毫米。",
    "pinyin": "Jiàn xì bù néng chāo guò bàn háo mǐ.",
    "vi": "Khe hở không được vượt quá nửa milimét.",
    "trap": "不能 đọc bù néng (bù trước thanh 2 giữ nguyên); 间 đọc jiàn.",
    "tone": "4-4-4-2-1-4-4-2-3"
  },
  {
    "id": "lap_s013",
    "zone": "lap",
    "zh": "请你检查一下底座。",
    "pinyin": "Qǐng nǐ jiǎn chá yí xià dǐ zuò.",
    "vi": "Bạn kiểm tra đế giúp tôi.",
    "trap": "请你 gồm hai thanh 3 liền: qǐng → qíng khi nói nhanh; 一下 đọc yíxià.",
    "tone": "3-3-3-2-2-4-3-4"
  },
  {
    "id": "lap_s014",
    "zone": "lap",
    "zh": "手臂装反了。",
    "pinyin": "Shǒu bì zhuāng fǎn le.",
    "vi": "Cánh tay lắp ngược rồi.",
    "trap": "反 fǎn thanh 3 là bổ ngữ kết quả 'ngược'; 装反了 khác 装错了 (lắp sai).",
    "tone": "3-4-1-3-0"
  },
  {
    "id": "lap_s015",
    "zone": "lap",
    "zh": "这个螺母太紧了，拧不动。",
    "pinyin": "Zhè ge luó mǔ tài jǐn le, nǐng bu dòng.",
    "vi": "Đai ốc này chặt quá, vặn không nổi.",
    "trap": "拧不动 là bổ ngữ khả năng: 不 đọc nhẹ bu; 紧 jǐn thanh 3.",
    "tone": "4-0-2-3-4-3-0-3-0-4"
  },
  {
    "id": "lap_s016",
    "zone": "lap",
    "zh": "把扳手递给我。",
    "pinyin": "Bǎ bān shou dì gěi wǒ.",
    "vi": "Đưa cờ lê cho tôi.",
    "trap": "递给 + người nhận; 扳手 đọc bānshou (手 nhẹ); gěi wǒ hai thanh 3.",
    "tone": "3-1-0-4-3-3"
  },
  {
    "id": "lap_s017",
    "zone": "lap",
    "zh": "我们要做承重测试。",
    "pinyin": "Wǒ men yào zuò chéng zhòng cè shì.",
    "vi": "Chúng ta phải làm thử nghiệm chịu tải.",
    "trap": "承重 đọc chéngzhòng (重 thanh 4); 我们 đọc wǒmen (们 nhẹ).",
    "tone": "3-0-4-4-2-4-4-4"
  },
  {
    "id": "lap_s018",
    "zone": "lap",
    "zh": "这个模型能承重五公斤。",
    "pinyin": "Zhè ge mó xíng néng chéng zhòng wǔ gōng jīn.",
    "vi": "Mô hình này chịu được năm ký.",
    "trap": "能 + động từ nói về khả năng; 五公斤 không cần lượng từ.",
    "tone": "4-0-2-2-2-2-4-3-1-1"
  },
  {
    "id": "lap_s019",
    "zone": "lap",
    "zh": "拉力测试没通过。",
    "pinyin": "Lā lì cè shì méi tōng guò.",
    "vi": "Bài thử lực kéo không đạt.",
    "trap": "没 + động từ phủ định việc đã xảy ra; 通过 tōngguò dùng cho kết quả bài kiểm tra.",
    "tone": "1-4-4-4-2-1-4"
  },
  {
    "id": "lap_s020",
    "zone": "lap",
    "zh": "零件在这个工位已经装好了。",
    "pinyin": "Líng jiàn zài zhè ge gōng wèi yǐ jīng zhuāng hǎo le.",
    "vi": "Chi tiết đã lắp xong ở vị trí làm việc này.",
    "trap": "装好 = lắp xong; 已经……了 nhấn mạnh việc đã hoàn thành.",
    "tone": "2-4-4-4-0-1-4-3-1-1-3-0"
  },
  {
    "id": "lap_s021",
    "zone": "lap",
    "zh": "请把半成品传给下一个工位。",
    "pinyin": "Qǐng bǎ bàn chéng pǐn chuán gěi xià yí ge gōng wèi.",
    "vi": "Hãy chuyền bán thành phẩm cho vị trí kế tiếp.",
    "trap": "传 đọc chuán; 一个 đứng trước thanh 4 đọc yí; 下一个 nghĩa là 'kế tiếp'.",
    "tone": "3-3-4-2-3-2-3-4-2-0-1-4"
  },
  {
    "id": "lap_s022",
    "zone": "lap",
    "zh": "这一道工序不能跳过。",
    "pinyin": "Zhè yí dào gōng xù bù néng tiào guò.",
    "vi": "Công đoạn này không được bỏ qua.",
    "trap": "Lượng từ 道 dùng cho công đoạn; 这一 đọc zhè yí; 不能 giữ bù.",
    "tone": "4-2-4-1-4-4-2-4-4"
  },
  {
    "id": "lap_s023",
    "zone": "lap",
    "zh": "每个成品都要质检。",
    "pinyin": "Měi ge chéng pǐn dōu yào zhì jiǎn.",
    "vi": "Mỗi thành phẩm đều phải QC.",
    "trap": "每 + lượng từ + 都 (đều); 质检 viết tắt của 质量检查.",
    "tone": "3-0-2-3-1-4-4-3"
  },
  {
    "id": "lap_s024",
    "zone": "lap",
    "zh": "这个是次品，要返工。",
    "pinyin": "Zhè ge shì cì pǐn, yào fǎn gōng.",
    "vi": "Cái này là hàng lỗi, phải làm lại.",
    "trap": "次品 là hàng lỗi; 返工 là làm lại; hai vế câu nối bằng dấu phẩy.",
    "tone": "4-0-4-4-3-4-3-1"
  },
  {
    "id": "lap_s025",
    "zone": "lap",
    "zh": "外壳有一道裂缝。",
    "pinyin": "Wài ké yǒu yí dào liè fèng.",
    "vi": "Vỏ ngoài có một vết nứt.",
    "trap": "一道 đọc yí dào; 缝 trong 裂缝 đọc fèng.",
    "tone": "4-2-3-2-4-4-4"
  },
  {
    "id": "lap_s026",
    "zone": "lap",
    "zh": "零件已经变形了，不能用。",
    "pinyin": "Líng jiàn yǐ jīng biàn xíng le, bù néng yòng.",
    "vi": "Chi tiết đã biến dạng, không dùng được.",
    "trap": "不能用 chỉ điều bị cấm/không khả thi; bù đứng trước thanh 2 giữ nguyên.",
    "tone": "2-4-3-1-4-2-0-4-2-4"
  },
  {
    "id": "lap_s027",
    "zone": "lap",
    "zh": "齿轮磨损得很厉害。",
    "pinyin": "Chǐ lún mó sǔn de hěn lì hài.",
    "vi": "Bánh răng mòn rất nặng.",
    "trap": "得 + mức độ là bổ ngữ trạng thái; 厉害 đọc lìhai (hai nhẹ).",
    "tone": "3-2-2-3-0-3-4-4"
  },
  {
    "id": "lap_s028",
    "zone": "lap",
    "zh": "请戴好安全帽和手套。",
    "pinyin": "Qǐng dài hǎo ān quán mào hé shǒu tào.",
    "vi": "Hãy đội mũ bảo hộ và đeo găng tay.",
    "trap": "戴 dài (đeo/đội) khác 带 dài (mang) cùng âm; 和 đọc hé.",
    "tone": "3-4-3-1-2-4-2-3-4"
  },
  {
    "id": "lap_s029",
    "zone": "lap",
    "zh": "弹簧装在轴上面。",
    "pinyin": "Tán huáng zhuāng zài zhóu shàng miàn.",
    "vi": "Lò xo được lắp trên trục.",
    "trap": "装在 + nơi chốn; 弹 đọc tán (đàn hồi), không phải dàn.",
    "tone": "2-2-1-4-2-4-4"
  },
  {
    "id": "lap_s030",
    "zone": "lap",
    "zh": "电线别碰到齿轮。",
    "pinyin": "Diàn xiàn bié pèng dào chǐ lún.",
    "vi": "Dây điện đừng chạm vào bánh răng.",
    "trap": "别 + động từ nghĩa là 'đừng'; 碰到 chỉ việc chạm phải.",
    "tone": "4-4-2-4-4-3-2"
  },
  {
    "id": "lap_s031",
    "zone": "lap",
    "zh": "先固定底座，再装手臂。",
    "pinyin": "Xiān gù dìng dǐ zuò, zài zhuāng shǒu bì.",
    "vi": "Cố định đế trước, rồi lắp cánh tay.",
    "trap": "先……再…… chỉ trình tự hai việc; 再 zài khác 在 zài về chữ.",
    "tone": "1-4-4-3-4-4-1-3-4"
  },
  {
    "id": "lap_s032",
    "zone": "lap",
    "zh": "胶水还没干，别动。",
    "pinyin": "Jiāo shuǐ hái méi gān, bié dòng.",
    "vi": "Keo chưa khô, đừng động vào.",
    "trap": "还没 + động từ: vẫn chưa; 干 đọc gān (khô), không đọc gàn.",
    "tone": "1-3-2-2-1-2-4"
  },
  {
    "id": "lap_s033",
    "zone": "lap",
    "zh": "备用螺丝在哪儿？",
    "pinyin": "Bèi yòng luó sī zài nǎr?",
    "vi": "Ốc dự phòng ở đâu?",
    "trap": "哪儿 đọc nǎr (âm uốn lưỡi cuối), nghĩa là 'ở đâu'; khác 那儿 nàr (ở đó).",
    "tone": "4-4-2-1-4-3"
  },
  {
    "id": "lap_s034",
    "zone": "lap",
    "zh": "把误差记录下来。",
    "pinyin": "Bǎ wù chā jì lù xià lái.",
    "vi": "Ghi lại sai số.",
    "trap": "下来 sau động từ ghi chép nghĩa là lưu giữ lại; 误差 khác 公差.",
    "tone": "3-4-1-4-4-4-2"
  },
  {
    "id": "lap_s035",
    "zone": "lap",
    "zh": "师傅，您看这样对不对？",
    "pinyin": "Shī fu, nín kàn zhè yàng duì bu duì?",
    "vi": "Sư phụ, thầy xem thế này đúng chưa?",
    "trap": "您 nín là kính ngữ; 对不对 là câu hỏi chính phản, bu đọc nhẹ.",
    "tone": "1-0-2-4-4-4-4-0-4"
  }
];

export const DIALOGS_LAP = [
  {
    "id": "lap_d01",
    "zone": "lap",
    "npc": "a-trang",
    "npcUid": "lap_trang",
    "zh": "装配关节",
    "pinyin": "zhuāng pèi guān jié",
    "vi": "Lắp khớp robot",
    "trap": "Chú ý động từ 装 (lắp) và bổ ngữ kết quả 进去.",
    "tone": "1-4-1-2",
    "scene": "Chị Trang hướng dẫn bạn lắp khớp cánh tay cho robot mô hình.",
    "lines": [
      {
        "id": "lap_d01_l01",
        "speaker": "npc",
        "zh": "今天我们要装机器人的手臂关节。",
        "pinyin": "Jīn tiān wǒ men yào zhuāng jī qì rén de shǒu bì guān jié.",
        "vi": "Hôm nay chúng ta lắp khớp cánh tay robot.",
        "trap": "要 + động từ chỉ dự định; 机器人的 dùng 的 để nối định ngữ.",
        "tone": "1-1-3-0-4-1-1-4-2-0-3-4-1-2"
      },
      {
        "id": "lap_d01_l02",
        "speaker": "player",
        "zh": "我先看哪一张图纸？",
        "pinyin": "Wǒ xiān kàn nǎ yì zhāng tú zhǐ?",
        "vi": "Tôi xem bản vẽ nào trước?",
        "trap": "哪 nǎ thanh 3 (hỏi 'nào'), khác 那 nà; 一张 đọc yì zhāng.",
        "tone": "3-1-4-3-4-1-2-3"
      },
      {
        "id": "lap_d01_l03",
        "speaker": "npc",
        "zh": "先看第一张，把轴对准卡槽。",
        "pinyin": "Xiān kàn dì yī zhāng, bǎ zhóu duì zhǔn qiǎ cáo.",
        "vi": "Xem tờ đầu, căn trục vào khe cài.",
        "trap": "Số thứ tự 第一 vẫn đọc yī thanh 1; 卡槽 đọc qiǎcáo.",
        "tone": "1-4-4-1-1-3-2-4-3-3-2"
      },
      {
        "id": "lap_d01_l04",
        "speaker": "player",
        "zh": "要不要先涂润滑油？",
        "pinyin": "Yào bu yào xiān tú rùn huá yóu?",
        "vi": "Có cần bôi dầu bôi trơn trước không?",
        "trap": "要不要 là câu hỏi chính phản; bu đọc nhẹ.",
        "tone": "4-0-4-1-2-4-2-2"
      },
      {
        "id": "lap_d01_l05",
        "speaker": "npc",
        "zh": "要，涂一点就够了。",
        "pinyin": "Yào, tú yì diǎn jiù gòu le.",
        "vi": "Cần, bôi chút là đủ.",
        "trap": "就……了 chỉ mức độ vừa đủ; 一点 đọc yì diǎn.",
        "tone": "4-2-4-3-4-4-0"
      },
      {
        "id": "lap_d01_l06",
        "speaker": "player",
        "zh": "好了，我装进去了。",
        "pinyin": "Hǎo le, wǒ zhuāng jìn qù le.",
        "vi": "Xong rồi, tôi lắp vào rồi.",
        "trap": "进去 là bổ ngữ xu hướng; hai chữ 了 có chức năng khác nhau.",
        "tone": "3-0-3-1-4-4-0"
      },
      {
        "id": "lap_d01_l07",
        "speaker": "npc",
        "zh": "转一下看看，顺不顺畅？",
        "pinyin": "Zhuàn yí xià kàn kan, shùn bu shùn chàng?",
        "vi": "Xoay thử xem có trơn không?",
        "trap": "转 đọc zhuàn; 看看 chữ sau đọc nhẹ kan.",
        "tone": "4-2-4-4-0-4-0-4-4"
      },
      {
        "id": "lap_d01_l08",
        "speaker": "player",
        "zh": "很顺畅，没有间隙。",
        "pinyin": "Hěn shùn chàng, méi yǒu jiàn xì.",
        "vi": "Rất trơn, không có khe hở.",
        "trap": "间 đọc jiàn; 没有 + danh từ phủ định sự tồn tại.",
        "tone": "3-4-4-2-3-4-4"
      }
    ]
  },
  {
    "id": "lap_d02",
    "zone": "lap",
    "npc": "a-hung",
    "npcUid": "lap_hung",
    "zh": "关节卡住了",
    "pinyin": "guān jié qiǎ zhù le",
    "vi": "Khớp bị kẹt",
    "trap": "Phân biệt 卡 qiǎ (kẹt) và 卡 kǎ (thẻ, khóa cài).",
    "tone": "1-2-3-4-0",
    "scene": "Anh Hùng giúp bạn xử lý một khớp robot bị kẹt cứng.",
    "lines": [
      {
        "id": "lap_d02_l01",
        "speaker": "player",
        "zh": "师傅，这个关节卡住了。",
        "pinyin": "Shī fu, zhè ge guān jié qiǎ zhù le.",
        "vi": "Sư phụ, khớp này bị kẹt rồi.",
        "trap": "师傅 đọc shīfu (傅 nhẹ); 卡住 đọc qiǎzhù.",
        "tone": "1-0-4-0-1-2-3-4-0"
      },
      {
        "id": "lap_d02_l02",
        "speaker": "npc",
        "zh": "别用力拧，先停一下。",
        "pinyin": "Bié yòng lì nǐng, xiān tíng yí xià.",
        "vi": "Đừng gồng sức vặn, dừng một chút đã.",
        "trap": "别 + động từ = đừng; 一下 đọc yíxià.",
        "tone": "2-4-4-3-1-2-2-4"
      },
      {
        "id": "lap_d02_l03",
        "speaker": "npc",
        "zh": "让我看看是哪里卡住。",
        "pinyin": "Ràng wǒ kàn kan shì nǎ lǐ qiǎ zhù.",
        "vi": "Để tôi xem kẹt ở chỗ nào.",
        "trap": "让 ràng thanh 4; 哪里 nǎlǐ hỏi nơi chốn.",
        "tone": "4-3-4-0-4-3-3-3-4"
      },
      {
        "id": "lap_d02_l04",
        "speaker": "player",
        "zh": "我觉得是齿轮没对齐。",
        "pinyin": "Wǒ jué de shì chǐ lún méi duì qí.",
        "vi": "Tôi nghĩ là bánh răng chưa căn chỉnh.",
        "trap": "觉得 đọc juéde (得 nhẹ); 没 + động từ phủ định kết quả.",
        "tone": "3-2-0-4-3-2-2-4-2"
      },
      {
        "id": "lap_d02_l05",
        "speaker": "npc",
        "zh": "对，有一个齿轮装反了。",
        "pinyin": "Duì, yǒu yí ge chǐ lún zhuāng fǎn le.",
        "vi": "Đúng, có một bánh răng lắp ngược.",
        "trap": "一个 đọc yí ge; 装反了 = lắp ngược.",
        "tone": "4-3-2-0-3-2-1-3-0"
      },
      {
        "id": "lap_d02_l06",
        "speaker": "player",
        "zh": "我把它拆下来重装。",
        "pinyin": "Wǒ bǎ tā chāi xià lái chóng zhuāng.",
        "vi": "Tôi tháo nó ra rồi lắp lại.",
        "trap": "重 ở đây đọc chóng (làm lại), không đọc zhòng.",
        "tone": "3-3-1-1-4-2-2-1"
      },
      {
        "id": "lap_d02_l07",
        "speaker": "npc",
        "zh": "拆的时候小心弹簧。",
        "pinyin": "Chāi de shí hou xiǎo xīn tán huáng.",
        "vi": "Lúc tháo cẩn thận lò xo.",
        "trap": "时候 đọc shíhou; 弹 đọc tán.",
        "tone": "1-0-2-0-3-1-2-2"
      },
      {
        "id": "lap_d02_l08",
        "speaker": "player",
        "zh": "好，现在转起来不卡了。",
        "pinyin": "Hǎo, xiàn zài zhuàn qǐ lái bù kǎ le.",
        "vi": "Ổn rồi, giờ xoay lên không kẹt nữa.",
        "trap": "不……了 nghĩa là 'không còn nữa'; 卡 ở đây đọc kǎ trong 'khựng'.",
        "tone": "3-4-4-4-3-2-4-3-0"
      }
    ]
  },
  {
    "id": "lap_d03",
    "zone": "lap",
    "npc": "a-lan",
    "npcUid": "lap_lan",
    "zh": "缺少配件",
    "pinyin": "quē shǎo pèi jiàn",
    "vi": "Thiếu phụ kiện",
    "trap": "Phân biệt 缺 (thiếu) và 少 (ít); 还 hái (còn) và 还 huán (trả).",
    "tone": "1-3-4-4",
    "scene": "Bạn đến kho nhờ chị Lan vì bộ phụ kiện bị thiếu.",
    "lines": [
      {
        "id": "lap_d03_l01",
        "speaker": "player",
        "zh": "我找不到电池盒的螺丝。",
        "pinyin": "Wǒ zhǎo bu dào diàn chí hé de luó sī.",
        "vi": "Tôi không tìm thấy ốc của hộp pin.",
        "trap": "找不到 là bổ ngữ khả năng phủ định; bu đọc nhẹ.",
        "tone": "3-3-0-4-4-2-2-0-2-1"
      },
      {
        "id": "lap_d03_l02",
        "speaker": "npc",
        "zh": "你再数一数配件包。",
        "pinyin": "Nǐ zài shǔ yi shǔ pèi jiàn bāo.",
        "vi": "Bạn đếm lại gói phụ kiện xem.",
        "trap": "数 đọc shǔ (đếm), khác shù (số); 数一数 chữ 一 đọc nhẹ.",
        "tone": "3-4-3-0-3-4-4-1"
      },
      {
        "id": "lap_d03_l03",
        "speaker": "player",
        "zh": "少了两个，还缺一个垫圈。",
        "pinyin": "Shǎo le liǎng ge, hái quē yí ge diàn quān.",
        "vi": "Thiếu hai cái, còn thiếu một long đền.",
        "trap": "两 dùng trước lượng từ thay cho 二; 还 ở đây đọc hái.",
        "tone": "3-0-3-0-2-1-2-0-4-1"
      },
      {
        "id": "lap_d03_l04",
        "speaker": "npc",
        "zh": "说明书上写要六个螺丝。",
        "pinyin": "Shuō míng shū shàng xiě yào liù ge luó sī.",
        "vi": "Sách hướng dẫn ghi cần sáu con ốc.",
        "trap": "写 xiě thanh 3; 要 ở đây là 'cần'.",
        "tone": "1-2-1-4-3-4-4-0-2-1"
      },
      {
        "id": "lap_d03_l05",
        "speaker": "npc",
        "zh": "备用零件在仓库里，我去拿。",
        "pinyin": "Bèi yòng líng jiàn zài cāng kù lǐ, wǒ qù ná.",
        "vi": "Linh kiện dự phòng ở trong kho, tôi đi lấy.",
        "trap": "在……里 nghĩa là 'ở trong'; 拿 ná thanh 2.",
        "tone": "4-4-2-4-4-1-4-3-3-4-2"
      },
      {
        "id": "lap_d03_l06",
        "speaker": "player",
        "zh": "谢谢，我先做别的工序。",
        "pinyin": "Xiè xie, wǒ xiān zuò bié de gōng xù.",
        "vi": "Cảm ơn, tôi làm công đoạn khác trước.",
        "trap": "谢谢 chữ sau đọc nhẹ; 别的 nghĩa là 'cái khác'.",
        "tone": "4-0-3-1-4-2-0-1-4"
      },
      {
        "id": "lap_d03_l07",
        "speaker": "npc",
        "zh": "拿来了，多余的请还给我。",
        "pinyin": "Ná lái le, duō yú de qǐng huán gěi wǒ.",
        "vi": "Lấy đến rồi, cái thừa xin trả lại tôi.",
        "trap": "还给 đọc huán gěi (trả), khác hái (còn).",
        "tone": "2-2-0-1-2-0-3-2-3-3"
      }
    ]
  },
  {
    "id": "lap_d04",
    "zone": "lap",
    "npc": "a-minh",
    "npcUid": "lap_minh",
    "zh": "螺丝松了",
    "pinyin": "luó sī sōng le",
    "vi": "Ốc bị lỏng",
    "trap": "Động từ 拧 nǐng đi với bổ ngữ 紧 (chặt) / 松 (lỏng) là cặp đối lập thường gặp.",
    "tone": "2-1-1-0",
    "scene": "Anh Minh nghe thấy tiếng kêu lạ và cùng bạn kiểm tra ốc.",
    "lines": [
      {
        "id": "lap_d04_l01",
        "speaker": "npc",
        "zh": "你听，这里有响声。",
        "pinyin": "Nǐ tīng, zhè lǐ yǒu xiǎng shēng.",
        "vi": "Bạn nghe này, chỗ này có tiếng kêu.",
        "trap": "响声 đọc xiǎngshēng; 你听 là lời gọi chú ý.",
        "tone": "3-1-4-3-3-3-1"
      },
      {
        "id": "lap_d04_l02",
        "speaker": "player",
        "zh": "是不是螺丝松动了？",
        "pinyin": "Shì bu shì luó sī sōng dòng le?",
        "vi": "Có phải ốc bị lỏng không?",
        "trap": "是不是 là câu hỏi chính phản; 松动 đọc sōngdòng.",
        "tone": "4-0-4-2-1-1-4-0"
      },
      {
        "id": "lap_d04_l03",
        "speaker": "npc",
        "zh": "用扳手检查每一个螺母。",
        "pinyin": "Yòng bān shou jiǎn chá měi yí ge luó mǔ.",
        "vi": "Dùng cờ lê kiểm tra từng đai ốc.",
        "trap": "用 + dụng cụ + động từ; 每一个 đọc měi yí ge.",
        "tone": "4-1-0-3-2-3-2-0-2-3"
      },
      {
        "id": "lap_d04_l04",
        "speaker": "player",
        "zh": "这个螺母确实松了。",
        "pinyin": "Zhè ge luó mǔ què shí sōng le.",
        "vi": "Đai ốc này đúng là lỏng thật.",
        "trap": "确 đọc què (thanh 4), 实 đọc shí (thanh 2); đừng đọc thành quē.",
        "tone": "4-0-2-3-4-2-1-0"
      },
      {
        "id": "lap_d04_l05",
        "speaker": "npc",
        "zh": "拧紧，但是别拧得太用力。",
        "pinyin": "Nǐng jǐn, dàn shì bié nǐng de tài yòng lì.",
        "vi": "Vặn chặt, nhưng đừng vặn quá mạnh.",
        "trap": "别 + động từ + 得 + mức độ; 但是 đọc dànshì.",
        "tone": "3-3-4-4-2-3-0-4-4-4"
      },
      {
        "id": "lap_d04_l06",
        "speaker": "player",
        "zh": "要不要加一个垫圈？",
        "pinyin": "Yào bu yào jiā yí ge diàn quān?",
        "vi": "Có cần thêm một long đền không?",
        "trap": "加 jiā thanh 1; 一个 đọc yí ge.",
        "tone": "4-0-4-1-2-0-4-1"
      },
      {
        "id": "lap_d04_l07",
        "speaker": "npc",
        "zh": "加吧，这样就不容易松动。",
        "pinyin": "Jiā ba, zhè yàng jiù bù róng yì sōng dòng.",
        "vi": "Thêm đi, vậy thì khó lỏng hơn.",
        "trap": "不容易 đọc bù róngyì (bù trước thanh 2 giữ nguyên); 吧 nhẹ.",
        "tone": "1-0-4-4-4-4-2-4-1-4"
      }
    ]
  },
  {
    "id": "lap_d05",
    "zone": "lap",
    "npc": "a-tuan",
    "npcUid": "lap_tuan",
    "zh": "耐久测试",
    "pinyin": "nài jiǔ cè shì",
    "vi": "Thử độ bền",
    "trap": "Chú ý 一 biến điệu (yì/yí) và các từ về lực: 拉力, 扭力, 承重.",
    "tone": "4-3-4-4",
    "scene": "Anh Tuấn chạy thử độ bền cho khớp robot đã lắp.",
    "lines": [
      {
        "id": "lap_d05_l01",
        "speaker": "npc",
        "zh": "现在做耐久测试，先挂五公斤。",
        "pinyin": "Xiàn zài zuò nài jiǔ cè shì, xiān guà wǔ gōng jīn.",
        "vi": "Bây giờ làm thử độ bền, treo năm ký trước.",
        "trap": "挂 guà thanh 4; 做测试 là cách nói 'làm thử nghiệm'.",
        "tone": "4-4-4-4-3-4-4-1-4-3-1-1"
      },
      {
        "id": "lap_d05_l02",
        "speaker": "player",
        "zh": "要测多少次？",
        "pinyin": "Yào cè duō shao cì?",
        "vi": "Cần đo bao nhiêu lần?",
        "trap": "多少 đọc duōshao (shao nhẹ); 次 cì là lượng từ số lần.",
        "tone": "4-4-1-0-4"
      },
      {
        "id": "lap_d05_l03",
        "speaker": "npc",
        "zh": "转动一千次，看有没有变形。",
        "pinyin": "Zhuàn dòng yì qiān cì, kàn yǒu méi yǒu biàn xíng.",
        "vi": "Xoay một nghìn lần, xem có biến dạng không.",
        "trap": "一千 đọc yì qiān; 有没有 là câu hỏi chính phản.",
        "tone": "4-4-4-1-4-4-3-2-3-4-2"
      },
      {
        "id": "lap_d05_l04",
        "speaker": "player",
        "zh": "到八百次的时候，有点松了。",
        "pinyin": "Dào bā bǎi cì de shí hou, yǒu diǎn sōng le.",
        "vi": "Đến lần thứ tám trăm thì hơi lỏng.",
        "trap": "……的时候 nghĩa là 'lúc ...'; 有点 + tính từ.",
        "tone": "4-1-3-4-0-2-0-3-3-1-0"
      },
      {
        "id": "lap_d05_l05",
        "speaker": "npc",
        "zh": "记录一下，这是不合格的。",
        "pinyin": "Jì lù yí xià, zhè shì bù hé gé de.",
        "vi": "Ghi lại đi, cái này không đạt.",
        "trap": "不合格 đọc bù hégé (bù trước thanh 2 giữ nguyên); 一下 đọc yíxià.",
        "tone": "4-4-2-4-4-4-4-2-2-0"
      },
      {
        "id": "lap_d05_l06",
        "speaker": "player",
        "zh": "扭力是不是不够？",
        "pinyin": "Niǔ lì shì bu shì bú gòu?",
        "vi": "Có phải mô-men xoắn không đủ không?",
        "trap": "不够 đọc bú gòu (bù đổi thành bú trước thanh 4).",
        "tone": "3-4-4-0-4-2-4"
      },
      {
        "id": "lap_d05_l07",
        "speaker": "npc",
        "zh": "对，下次把扭力调大一点。",
        "pinyin": "Duì, xià cì bǎ niǔ lì tiáo dà yì diǎn.",
        "vi": "Đúng, lần sau chỉnh mô-men lớn hơn một chút.",
        "trap": "调 ở đây đọc tiáo (chỉnh); 一点 đọc yì diǎn.",
        "tone": "4-4-4-3-3-4-2-4-4-3"
      }
    ]
  },
  {
    "id": "lap_d06",
    "zone": "lap",
    "npc": "a-huong",
    "npcUid": "lap_huong",
    "zh": "流水线传递",
    "pinyin": "liú shuǐ xiàn chuán dì",
    "vi": "Chuyền lắp trên dây chuyền",
    "trap": "传 chuán (chuyền) khác 转 zhuàn (xoay); 谁 đọc shéi.",
    "tone": "2-3-4-2-4",
    "scene": "Chị Hương xếp bạn vào một vị trí trên dây chuyền lắp ráp.",
    "lines": [
      {
        "id": "lap_d06_l01",
        "speaker": "npc",
        "zh": "这条流水线一共有五个工位。",
        "pinyin": "Zhè tiáo liú shuǐ xiàn yí gòng yǒu wǔ ge gōng wèi.",
        "vi": "Dây chuyền này tổng cộng có năm vị trí.",
        "trap": "一共 đọc yí gòng; 条 là lượng từ cho dây chuyền.",
        "tone": "4-2-2-3-4-2-4-3-3-0-1-4"
      },
      {
        "id": "lap_d06_l02",
        "speaker": "player",
        "zh": "我在第三个工位吗？",
        "pinyin": "Wǒ zài dì sān ge gōng wèi ma?",
        "vi": "Tôi ở vị trí thứ ba phải không?",
        "trap": "第 + số = thứ tự; 吗 ở cuối câu hỏi đọc nhẹ.",
        "tone": "3-4-4-1-0-1-4-0"
      },
      {
        "id": "lap_d06_l03",
        "speaker": "npc",
        "zh": "对，你负责装外壳。",
        "pinyin": "Duì, nǐ fù zé zhuāng wài ké.",
        "vi": "Đúng, bạn phụ trách lắp vỏ ngoài.",
        "trap": "负责 đọc fùzé; 装外壳 = lắp vỏ.",
        "tone": "4-3-4-2-1-4-2"
      },
      {
        "id": "lap_d06_l04",
        "speaker": "player",
        "zh": "装好以后传给谁？",
        "pinyin": "Zhuāng hǎo yǐ hòu chuán gěi shéi?",
        "vi": "Lắp xong thì chuyền cho ai?",
        "trap": "传 đọc chuán; 谁 đọc shéi (cũng có thể shuí).",
        "tone": "1-3-3-4-2-3-2"
      },
      {
        "id": "lap_d06_l05",
        "speaker": "npc",
        "zh": "传给第四个工位，他们焊接电线。",
        "pinyin": "Chuán gěi dì sì ge gōng wèi, tā men hàn jiē diàn xiàn.",
        "vi": "Chuyền cho vị trí thứ tư, họ hàn dây điện.",
        "trap": "他们 đọc tāmen (们 nhẹ); 焊接 đọc hànjiē.",
        "tone": "2-3-4-4-0-1-4-1-0-4-1-4-4"
      },
      {
        "id": "lap_d06_l06",
        "speaker": "player",
        "zh": "前面太慢了，我这里没有零件。",
        "pinyin": "Qián miàn tài màn le, wǒ zhè lǐ méi yǒu líng jiàn.",
        "vi": "Phía trước chậm quá, chỗ tôi không có chi tiết.",
        "trap": "前面 chỉ vị trí phía trước trên dây chuyền; 这里 đọc zhèlǐ.",
        "tone": "2-4-4-4-0-3-4-3-2-3-2-4"
      },
      {
        "id": "lap_d06_l07",
        "speaker": "npc",
        "zh": "别着急，我去叫组长调整。",
        "pinyin": "Bié zháo jí, wǒ qù jiào zǔ zhǎng tiáo zhěng.",
        "vi": "Đừng vội, tôi đi gọi tổ trưởng điều chỉnh.",
        "trap": "着急 đọc zháojí (着 thanh 2); 组长 đọc zǔzhǎng; 调整 đọc tiáozhěng.",
        "tone": "2-2-2-3-4-4-3-3-2-3"
      }
    ]
  },
  {
    "id": "lap_d07",
    "zone": "lap",
    "npc": "a-khoa",
    "npcUid": "lap_khoa",
    "zh": "质检成品",
    "pinyin": "zhì jiǎn chéng pǐn",
    "vi": "QC thành phẩm",
    "trap": "Phân biệt 返工 (làm lại) và 报废 (loại bỏ); nhớ 不合格 bù hégé.",
    "tone": "4-3-2-3",
    "scene": "Anh Khoa kiểm tra một thành phẩm robot ở cuối dây chuyền.",
    "lines": [
      {
        "id": "lap_d07_l01",
        "speaker": "npc",
        "zh": "我是质检员，请把成品放在这里。",
        "pinyin": "Wǒ shì zhì jiǎn yuán, qǐng bǎ chéng pǐn fàng zài zhè lǐ.",
        "vi": "Tôi là nhân viên QC, xin đặt thành phẩm ở đây.",
        "trap": "质检员 đọc zhìjiǎnyuán; 放在 + nơi chốn.",
        "tone": "3-4-4-3-2-3-3-2-3-4-4-4-3"
      },
      {
        "id": "lap_d07_l02",
        "speaker": "player",
        "zh": "请您看看，手臂转得很灵活。",
        "pinyin": "Qǐng nín kàn kan, shǒu bì zhuàn de hěn líng huó.",
        "vi": "Xin anh xem, cánh tay xoay rất linh hoạt.",
        "trap": "您 nín là kính ngữ; 转得很灵活 là bổ ngữ trạng thái.",
        "tone": "3-2-4-0-3-4-4-0-3-2-2"
      },
      {
        "id": "lap_d07_l03",
        "speaker": "npc",
        "zh": "外壳有一点划痕。",
        "pinyin": "Wài ké yǒu yì diǎn huà hén.",
        "vi": "Vỏ ngoài có chút vết xước.",
        "trap": "划痕 đọc huàhén (划 thanh 4); 一点 đọc yì diǎn.",
        "tone": "4-2-3-4-3-4-2"
      },
      {
        "id": "lap_d07_l04",
        "speaker": "player",
        "zh": "那算不算合格？",
        "pinyin": "Nà suàn bu suàn hé gé?",
        "vi": "Vậy có tính là đạt không?",
        "trap": "那 nà thanh 4 khác 哪 nǎ; 算 suàn nghĩa là 'tính là'.",
        "tone": "4-4-0-4-2-2"
      },
      {
        "id": "lap_d07_l05",
        "speaker": "npc",
        "zh": "划痕太深，要返工。",
        "pinyin": "Huà hén tài shēn, yào fǎn gōng.",
        "vi": "Vết xước quá sâu, phải làm lại.",
        "trap": "太 + tính từ chỉ mức độ quá; 返工 đọc fǎngōng.",
        "tone": "4-2-4-1-4-3-1"
      },
      {
        "id": "lap_d07_l06",
        "speaker": "player",
        "zh": "如果变形了呢？",
        "pinyin": "Rú guǒ biàn xíng le ne?",
        "vi": "Nếu bị biến dạng thì sao?",
        "trap": "如果……呢 là cách hỏi tiếp 'vậy nếu ... thì sao'.",
        "tone": "2-3-4-2-0-0"
      },
      {
        "id": "lap_d07_l07",
        "speaker": "npc",
        "zh": "变形或者断裂的就报废。",
        "pinyin": "Biàn xíng huò zhě duàn liè de jiù bào fèi.",
        "vi": "Cái nào biến dạng hoặc gãy nứt thì loại bỏ.",
        "trap": "或者 dùng trong câu trần thuật, khác 还是 dùng trong câu hỏi lựa chọn.",
        "tone": "4-2-4-3-4-4-0-4-4-4"
      },
      {
        "id": "lap_d07_l08",
        "speaker": "player",
        "zh": "明白了，我马上重新做。",
        "pinyin": "Míng bai le, wǒ mǎ shàng chóng xīn zuò.",
        "vi": "Hiểu rồi, tôi làm lại ngay.",
        "trap": "明白 đọc míngbai (bai nhẹ); 重新 đọc chóngxīn (làm lại).",
        "tone": "2-0-0-3-3-4-2-1-4"
      }
    ]
  }
];

export const DIALOG_LAP_BY_NPC = DIALOGS_LAP.reduce((acc, d) => {
  (acc[d.npc] = acc[d.npc] || []).push(d);
  return acc;
}, {});

export const DIALOG_LAP = {
  zone: ZONE_LAP,
  npcs: NPCS_LAP,
  sentences: SENTENCES_LAP,
  dialogs: DIALOGS_LAP,
  dialogsByNpc: DIALOG_LAP_BY_NPC,
};

export default DIALOG_LAP;
