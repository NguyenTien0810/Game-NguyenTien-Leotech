// src/data/dialog_son.js
// Mẫu câu + hội thoại thực tế Xưởng Phun Sơn (喷漆车间). Tương thích dataLoader.js:
// export default = object theo npcId (đúng id trong assets/manifest.json, xưởng "phun-son").
//   npcId -> { npc, uid, phrases: [mẫu câu], conversations: [hội thoại] }
// uid là mã duy nhất toàn game của NPC (son_thai khác ep_thai; son_dung khác in_dung; son_zhuguan khác in_zhuguan).
// Mẫu câu:   id son_p##  | Hội thoại: id son_c## | Lời thoại: id son_c##_l## (who: 'npc' | 'player')
// Trường mỗi mục: id, zh, pinyin, vi, trap (bẫy cho người Việt), tone (thanh điệu từng âm tiết, 5 = thanh nhẹ).
// '{name}' trong vi = tên người chơi, thay khi hiển thị.
// Gói bổ sung: dialog_son_v2.js (id mới, không đè id đã có).

export default {
  "qc-mai": {
    npc: "qc-mai",
    uid: "son_qc_mai",
    phrases: [
      { id: "son_p01", zh: "喷涂前先检查表面有没有灰尘。", pinyin: "Pēntú qián xiān jiǎnchá biǎomiàn yǒu méiyǒu huīchén.", vi: "Trước khi phun, kiểm tra bề mặt có bụi không.", trap: "…前 = trước khi…; 有没有 + danh từ = có … không; 先 đứng trước động từ.", tone: "1-2-2-1-3-2-3-4-3-2-3-1-2" },
      { id: "son_p02", zh: "颜色要跟色板一样。", pinyin: "Yánsè yào gēn sèbǎn yíyàng.", vi: "Màu phải giống tấm màu mẫu.", trap: "跟…一样 = giống…; 一样 đọc yíyàng (一 đổi thanh 2 trước thanh 4).", tone: "2-4-4-1-4-3-2-4" },
      { id: "son_p03", zh: "膜厚不够，要补喷。", pinyin: "Móhòu bú gòu, yào bǔ pēn.", vi: "Độ dày màng sơn chưa đủ, phải phun bù.", trap: "不够 đọc bú gòu; 补 + động từ = làm bù (补喷); 膜 mó khác 模 mú.", tone: "2-4-2-4-4-3-1" },
      { id: "son_p04", zh: "这批货的附着力测试合格了。", pinyin: "Zhè pī huò de fùzhuólì cèshì hégé le.", vi: "Lô hàng này đã đạt thử độ bám dính.", trap: "批 pī là lượng từ 'lô'; A的B: 这批货的附着力测试 = thử độ bám của lô hàng.", tone: "4-1-4-5-4-2-4-4-4-2-2-5" },
      { id: "son_p05", zh: "良品放这边，不良品放那边。", pinyin: "Liángpǐn fàng zhèbiān, bùliángpǐn fàng nàbiān.", vi: "Hàng đạt để bên này, hàng lỗi để bên kia.", trap: "这边 zhèbiān (bên này) đối với 那边 nàbiān (bên kia); 不 đọc bù trước thanh 2.", tone: "2-3-4-4-1-4-2-3-4-4-1" },
    ],
    conversations: [
        {
          id: "son_c08", topic: "qc",
          zh: "品检", pinyin: "pǐnjiǎn", vi: "QC kiểm hàng",
          trap: "QC lớp sơn: ngoại quan, độ bóng, độ dày màng sơn; hàng không đạt thì dặm sơn hoặc làm lại và tách riêng. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3",
          lines: [
            { id: "son_c08_l01", who: "npc", zh: "这批货要出货了，我们先做外观检查。", pinyin: "Zhè pī huò yào chūhuò le, wǒmen xiān zuò wàiguān jiǎnchá.", vi: "{name}, lô hàng này sắp xuất rồi, chúng ta kiểm ngoại quan trước.", trap: "要…了 = sắp…; 出货 chūhuò = xuất hàng; 外观 wàiguān = ngoại quan.", tone: "4-1-4-4-1-4-5-3-5-1-4-4-1-3-2" },
            { id: "son_c08_l02", who: "player", zh: "要看哪些缺陷？", pinyin: "Yào kàn nǎxiē quēxiàn?", vi: "Cần xem những khuyết điểm nào?", trap: "哪些 nǎxiē = những … nào; 缺陷 quēxiàn = khuyết điểm; qu- = q + ü.", tone: "4-4-3-1-1-4" },
            { id: "son_c08_l03", who: "npc", zh: "看有没有流挂、橘皮、针孔、颗粒和划痕。", pinyin: "Kàn yǒu méiyǒu liúguà, júpí, zhēnkǒng, kēlì hé huáhén.", vi: "Xem có chảy sơn, vỏ cam, lỗ kim, hạt bụi và vết xước không.", trap: "Liệt kê dùng dấu 、 và nối mục cuối bằng 和; 有没有 = có … không.", tone: "4-3-2-3-2-4-2-2-1-3-1-4-2-2-2" },
            { id: "son_c08_l04", who: "player", zh: "光泽度怎么测？", pinyin: "Guāngzédù zěnme cè?", vi: "Độ bóng đo thế nào?", trap: "测 cè thanh 4 = đo đạc; 怎么 + động từ = làm thế nào.", tone: "1-2-4-3-5-4" },
            { id: "son_c08_l05", who: "npc", zh: "用光泽仪测，要跟标准样板一样。", pinyin: "Yòng guāngzéyí cè, yào gēn biāozhǔn yàngbǎn yíyàng.", vi: "Dùng máy đo độ bóng, phải giống mẫu chuẩn.", trap: "跟…一样 = giống…; 标准样板 = mẫu chuẩn; 一样 đọc yíyàng.", tone: "4-1-2-2-4-4-1-1-3-4-3-2-4" },
            { id: "son_c08_l06", who: "player", zh: "膜厚呢？", pinyin: "Móhòu ne?", vi: "Còn độ dày màng sơn?", trap: "…呢？ = còn … thì sao?; 膜 mó (màng) khác 模 mú (khuôn).", tone: "2-4-5" },
            { id: "son_c08_l07", who: "npc", zh: "用测厚仪，每批抽十个，不合格的要补漆或者返工。", pinyin: "Yòng cèhòuyí, měi pī chōu shí gè, bù hégé de yào bǔqī huòzhě fǎngōng.", vi: "Dùng máy đo độ dày, mỗi lô rút mười cái, cái không đạt phải dặm sơn hoặc làm lại.", trap: "每批抽十个 = mỗi lô rút mười cái; 不合格 bù hégé; 补漆 bǔqī = dặm sơn; 返工 fǎngōng = làm lại. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-4-4-2-3-1-1-2-4-4-2-2-5-4-3-1-4-3-3-1" },
            { id: "son_c08_l08", who: "player", zh: "明白，不合格的我放红筐里。", pinyin: "Míngbai, bù hégé de wǒ fàng hóng kuāng lǐ.", vi: "Hiểu rồi, cái không đạt tôi bỏ vào rổ đỏ.", trap: "不合格的 = những cái không đạt (的 biến cụm thành danh từ); 红筐 = rổ đỏ.", tone: "2-5-4-2-2-5-3-4-2-1-3" },
          ],
        },
    ],
  },
  "zhuguan": {
    npc: "zhuguan",
    uid: "son_zhuguan",
    phrases: [
      { id: "son_p06", zh: "喷房里不能有火。", pinyin: "Pēnfáng lǐ bù néng yǒu huǒ.", vi: "Trong buồng phun không được có lửa.", trap: "不能 đọc bù néng (不 giữ thanh 4 trước thanh 2); 火 huǒ thanh 3 (lửa). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-2-3-4-2-3-3" },
      { id: "son_p07", zh: "戴好口罩和手套再进去。", pinyin: "Dài hǎo kǒuzhào hé shǒutào zài jìnqù.", vi: "Đeo khẩu trang và găng tay cẩn thận rồi mới vào.", trap: "戴好 = đeo cho tốt (好 báo kết quả); …再… = làm xong … rồi mới…; 进去 = đi vào. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-3-4-2-3-4-4-4-4" },
      { id: "son_p08", zh: "今天要喷五百个。", pinyin: "Jīntiān yào pēn wǔ bǎi gè.", vi: "Hôm nay phải phun 500 cái.", trap: "百 bǎi thanh 3; 五百个 = 500 cái, lượng từ 个 đứng cuối. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-1-4-1-3-3-4" },
      { id: "son_p09", zh: "做完要写记录。", pinyin: "Zuò wán yào xiě jìlù.", vi: "Làm xong phải ghi chép.", trap: "做完 = làm xong (完 báo kết thúc); 写 xiě thanh 3; 记录 jìlù hai thanh 4.", tone: "4-2-4-3-4-4" },
      { id: "son_p10", zh: "有异味要马上开通风。", pinyin: "Yǒu yìwèi yào mǎshàng kāi tōngfēng.", vi: "Có mùi lạ phải mở thông gió ngay.", trap: "有…要…: điều kiện rồi hành động; 马上 mǎshàng đứng trước động từ; 开通风 = bật thông gió.", tone: "3-4-4-4-3-4-1-1-1" },
    ],
    conversations: [
        {
          id: "son_c07", topic: "mui-son",
          zh: "气味", pinyin: "qìwèi", vi: "Mùi sơn",
          trap: "Mùi sơn nặng là dấu hiệu cần thông gió và đổi dụng cụ bảo hộ; chóng mặt thì phải ra ngoài nghỉ ngay.", tone: "4-4",
          lines: [
            { id: "son_c07_l01", who: "npc", zh: "喷房里味道很重，大家要注意通风。", pinyin: "Pēnfáng lǐ wèidao hěn zhòng, dàjiā yào zhùyì tōngfēng.", vi: "{name}, trong buồng phun mùi rất nặng, mọi người phải chú ý thông gió.", trap: "味道 wèidao = mùi; 很重 hěn zhòng = rất nặng (重 đọc zhòng); 大家 dàjiā = mọi người.", tone: "1-2-3-4-5-3-4-4-1-4-4-4-1-1" },
            { id: "son_c07_l02", who: "player", zh: "我头有点晕，是因为漆的气味吗？", pinyin: "Wǒ tóu yǒu diǎn yūn, shì yīnwèi qī de qìwèi ma?", vi: "Đầu tôi hơi choáng, có phải vì mùi sơn không?", trap: "有点 + tính từ = hơi… (điều không dễ chịu); 晕 yūn thanh 1 (choáng); 因为 yīnwèi = vì. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-2-3-3-1-4-1-4-1-5-4-4-5" },
            { id: "son_c07_l03", who: "npc", zh: "有可能，马上出来休息，喝点水。", pinyin: "Yǒu kěnéng, mǎshàng chūlái xiūxi, hē diǎn shuǐ.", vi: "Có thể, ra ngoài nghỉ ngay, uống chút nước.", trap: "出来 chūlái = ra đây; 喝点水 = uống chút nước; 休息 xiūxi, chữ xi đọc nhẹ. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-2-3-4-1-2-1-5-1-3-3" },
            { id: "son_c07_l04", who: "player", zh: "我戴着口罩，还是有味道。", pinyin: "Wǒ dài zhe kǒuzhào, háishi yǒu wèidao.", vi: "Tôi đang đeo khẩu trang mà vẫn có mùi.", trap: "戴着 = đang đeo (着 đọc nhẹ zhe); 还是 háishi = vẫn; 口罩 kǒuzhào.", tone: "3-4-5-3-4-2-5-3-4-5" },
            { id: "son_c07_l05", who: "npc", zh: "普通口罩不行，要戴防毒面具。", pinyin: "Pǔtōng kǒuzhào bù xíng, yào dài fángdú miànjù.", vi: "Khẩu trang thường không được, phải đeo mặt nạ phòng độc.", trap: "不行 bù xíng = không được (不 giữ thanh 4 trước thanh 2); 普通 pǔtōng thanh 3-1.", tone: "3-1-3-4-4-2-4-4-2-2-4-4" },
            { id: "son_c07_l06", who: "player", zh: "防毒面具的滤芯多久换一次？", pinyin: "Fángdú miànjù de lǜxīn duō jiǔ huàn yí cì?", vi: "Lõi lọc của mặt nạ bao lâu thay một lần?", trap: "滤芯 lǜxīn = lõi lọc (lǜ có ü); 多久…一次 = bao lâu một lần; 一次 đọc yí cì.", tone: "2-2-4-4-5-4-1-1-3-4-2-4" },
            { id: "son_c07_l07", who: "npc", zh: "按说明书上的时间换，或者有异味就换。", pinyin: "Àn shuōmíngshū shàng de shíjiān huàn, huòzhě yǒu yìwèi jiù huàn.", vi: "Thay theo thời gian ghi trong sách hướng dẫn, hoặc có mùi lạ thì thay.", trap: "按…换 = thay theo…; 说明书 shuōmíngshū = sách hướng dẫn; 或者 huòzhě = hoặc (câu trần thuật). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "5-1-2-1-4-5-2-1-4-4-3-3-4-4-4-4" },
            { id: "son_c07_l08", who: "player", zh: "好，我记下来，下班前换新的。", pinyin: "Hǎo, wǒ jì xiàlái, xiàbān qián huàn xīn de.", vi: "Được, tôi ghi lại, trước giờ tan ca sẽ thay cái mới.", trap: "记下来 = ghi lại (下来 chỉ hành động lưu lại); 下班前 = trước khi tan ca; 新的 = cái mới.", tone: "3-3-4-4-2-4-1-2-4-1-5" },
          ],
        },
    ],
  },
  "a-trang": {
    npc: "a-trang",
    uid: "son_trang",
    phrases: [
      { id: "son_p11", zh: "按比例调漆，不要凭感觉。", pinyin: "Àn bǐlì tiáo qī, bú yào píng gǎnjué.", vi: "Pha sơn theo tỷ lệ, đừng làm theo cảm giác.", trap: "按 + danh từ = theo…; 不要 đọc bú yào; 凭 píng thanh 2 (dựa vào).", tone: "5-3-4-2-1-2-4-2-3-2" },
      { id: "son_p12", zh: "漆和稀释剂是三比一。", pinyin: "Qī hé xīshìjì shì sān bǐ yī.", vi: "Sơn và dung môi tỉ lệ 3:1.", trap: "三比一 = tỉ lệ 3:1; khi đọc tỉ lệ, 一 giữ thanh 1.", tone: "1-2-1-4-4-4-1-3-1" },
      { id: "son_p13", zh: "搅拌五分钟，再过滤。", pinyin: "Jiǎobàn wǔ fēnzhōng, zài guòlǜ.", vi: "Khuấy năm phút, rồi lọc.", trap: "Thời lượng đứng sau động từ: 搅拌五分钟; 再 = rồi tiếp theo; 过滤 guòlǜ có ü.", tone: "3-4-3-1-1-4-4-4" },
    ],
    conversations: [
        {
          id: "son_c01", topic: "pha-son",
          zh: "调漆", pinyin: "tiáoqī", vi: "Pha sơn",
          trap: "Pha sơn đúng thứ tự: tỉ lệ dung môi, chất đóng rắn, khuấy, đo độ nhớt, lọc.", tone: "2-1",
          lines: [
            { id: "son_c01_l01", who: "npc", zh: "今天要喷白色的底漆，你来帮我调漆。", pinyin: "Jīntiān yào pēn báisè de dǐqī, nǐ lái bāng wǒ tiáo qī.", vi: "{name}, hôm nay phải phun sơn lót màu trắng, lại giúp tôi pha sơn.", trap: "调漆 tiáo qī = pha sơn (调 thanh 2); 底漆 dǐqī = sơn lót; 的 đọc nhẹ.", tone: "1-1-4-1-2-4-5-3-1-3-2-1-3-2-1" },
            { id: "son_c01_l02", who: "player", zh: "要放多少稀释剂？", pinyin: "Yào fàng duōshao xīshìjì?", vi: "Cần bỏ bao nhiêu dung môi?", trap: "多少 + danh từ hỏi số lượng; 稀释剂 xīshìjì ba âm 1-4-4.", tone: "4-4-1-5-1-4-4" },
            { id: "son_c01_l03", who: "npc", zh: "漆和稀释剂是三比一，不要凭感觉。", pinyin: "Qī hé xīshìjì shì sān bǐ yī, bú yào píng gǎnjué.", vi: "Sơn và dung môi tỉ lệ 3:1, đừng làm theo cảm giác.", trap: "三比一 = 3:1, một giữ thanh 1 khi đọc tỉ lệ; 不要 đọc bú yào.", tone: "1-2-1-4-4-4-1-3-1-2-4-2-3-2" },
            { id: "son_c01_l04", who: "player", zh: "固化剂什么时候放？", pinyin: "Gùhuàjì shénme shíhou fàng?", vi: "Khi nào bỏ chất đóng rắn?", trap: "什么时候 = khi nào, đứng trước động từ; 固化剂 gùhuàjì ba thanh 4.", tone: "4-4-4-2-5-2-5-4" },
            { id: "son_c01_l05", who: "npc", zh: "最后放，放完要搅拌五分钟。", pinyin: "Zuìhòu fàng, fàng wán yào jiǎobàn wǔ fēnzhōng.", vi: "Bỏ sau cùng, bỏ xong phải khuấy năm phút.", trap: "最后 zuìhòu = cuối cùng; 放完 = bỏ xong (完 báo kết thúc); 五分钟 không cần lượng từ 个.", tone: "4-4-4-4-2-4-3-4-3-1-1" },
            { id: "son_c01_l06", who: "player", zh: "要不要用粘度杯量一下？", pinyin: "Yào bu yào yòng niándùbēi liáng yíxià?", vi: "Có cần dùng cốc đo độ nhớt đo thử không?", trap: "粘度 niándù (nián thanh 2), khác zhān (dán); 量一下 = đo thử, 一下 đọc yíxià.", tone: "4-5-4-4-2-4-1-2-2-4" },
            { id: "son_c01_l07", who: "npc", zh: "要，然后过滤，不然会有颗粒。", pinyin: "Yào, ránhòu guòlǜ, bùrán huì yǒu kēlì.", vi: "Cần, sau đó lọc, nếu không sẽ có hạt bụi.", trap: "不然 = nếu không thì; 过滤 guòlǜ có ü; 颗粒 kēlì = hạt lấm tấm trên bề mặt.", tone: "4-2-4-4-4-4-2-4-3-1-4" },
            { id: "son_c01_l08", who: "player", zh: "好，我现在就去做。", pinyin: "Hǎo, wǒ xiànzài jiù qù zuò.", vi: "Vâng, tôi đi làm ngay bây giờ.", trap: "现在就 = ngay bây giờ (就 nhấn mạnh sự tức thì); 去做 = đi làm.", tone: "3-3-4-4-4-4-4" },
          ],
        },
    ],
  },
  "a-thai": {
    npc: "a-thai",
    uid: "son_thai",
    phrases: [
      { id: "son_p14", zh: "喷枪离产品二十厘米。", pinyin: "Pēnqiāng lí chǎnpǐn èrshí límǐ.", vi: "Súng phun cách sản phẩm 20 cm.", trap: "A离B + khoảng cách = A cách B…; 二十厘米 èrshí límǐ. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-1-2-3-3-4-2-2-3" },
      { id: "son_p15", zh: "手要匀速移动，别停。", pinyin: "Shǒu yào yúnsù yídòng, bié tíng.", vi: "Tay phải di chuyển đều, đừng dừng.", trap: "匀速 yúnsù = tốc độ đều; 别 + động từ = đừng…; 移动 yídòng.", tone: "3-4-2-4-2-4-2-2" },
      { id: "son_p16", zh: "喷太厚会流挂。", pinyin: "Pēn tài hòu huì liúguà.", vi: "Phun dày quá sẽ chảy sơn.", trap: "太 + tính từ + 会 + hậu quả: 太厚会流挂; 厚 hòu thanh 4 (dày).", tone: "1-4-4-4-2-4" },
      { id: "son_p17", zh: "喷之前先用气枪吹一遍。", pinyin: "Pēn zhī qián xiān yòng qìqiāng chuī yí biàn.", vi: "Trước khi phun, thổi sạch bằng súng hơi một lượt.", trap: "气枪 qìqiāng = súng hơi (thổi bụi); 一遍 đọc yí biàn (一 đổi thanh 2 trước thanh 4).", tone: "1-1-2-1-4-4-1-1-2-4" },
    ],
    conversations: [
    ],
  },
  "a-khang": {
    npc: "a-khang",
    uid: "son_khang",
    phrases: [
      { id: "son_p18", zh: "气压调到四公斤。", pinyin: "Qìyā tiáo dào sì gōngjīn.", vi: "Chỉnh áp suất khí lên 4 kg (tức 4 kgf/cm²).", trap: "Xưởng nói 公斤 cho áp suất, không phải khối lượng; 四 sì (khác 十 shí) – hay nhầm s/sh.", tone: "4-1-2-4-4-1-1" },
      { id: "son_p19", zh: "喷嘴堵了，要拆下来洗。", pinyin: "Pēnzuǐ dǔ le, yào chāi xiàlái xǐ.", vi: "Đầu phun bị tắc, phải tháo ra rửa.", trap: "堵 dǔ thanh 3 (tắc); 拆下来 = tháo ra; 拆 chāi thanh 1. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-3-3-5-4-1-4-2-3" },
      { id: "son_p20", zh: "每次用完要清洗喷枪。", pinyin: "Měi cì yòng wán yào qīngxǐ pēnqiāng.", vi: "Mỗi lần dùng xong phải rửa súng phun.", trap: "每次 = mỗi lần; 用完 = dùng xong; 清洗 qīngxǐ = rửa sạch.", tone: "3-4-4-2-4-1-3-1-1" },
      { id: "son_p21", zh: "稀释剂放太多，漆会变稀。", pinyin: "Xīshìjì fàng tài duō, qī huì biàn xī.", vi: "Bỏ dung môi nhiều quá, sơn sẽ loãng.", trap: "放太多 = bỏ nhiều quá; 变稀 = trở nên loãng (变 + tính từ); 稀 xī thanh 1.", tone: "1-4-4-4-4-1-1-4-4-1" },
    ],
    conversations: [
    ],
  },
  "a-khuyen": {
    npc: "a-khuyen",
    uid: "son_khuyen",
    phrases: [
      { id: "son_p22", zh: "这批颜色偏黄。", pinyin: "Zhè pī yánsè piān huáng.", vi: "Lô này màu bị ngả vàng.", trap: "偏 + màu = ngả màu…; 偏黄 = ngả vàng; 批 pī lượng từ 'lô'.", tone: "4-1-2-4-1-2" },
      { id: "son_p23", zh: "对着灯光看，色差更明显。", pinyin: "Duì zhe dēngguāng kàn, sèchā gèng míngxiǎn.", vi: "Nhìn dưới đèn thì lệch màu rõ hơn.", trap: "更 gèng + tính từ = càng/hơn…; 对着 duìzhe = hướng về phía; 明显 míngxiǎn.", tone: "4-5-1-1-4-4-1-4-2-3" },
    ],
    conversations: [
        {
          id: "son_c02", topic: "lech-mau",
          zh: "色差", pinyin: "sèchā", vi: "Lệch màu",
          trap: "Lệch màu thường do pha sơn sai hoặc nhiệt độ sấy; luôn so với tấm màu mẫu dưới nhiều nguồn sáng.", tone: "4-1",
          lines: [
            { id: "son_c02_l01", who: "npc", zh: "你看，这批的颜色比色板偏黄。", pinyin: "Nǐ kàn, zhè pī de yánsè bǐ sèbǎn piān huáng.", vi: "{name}, xem này, màu lô này ngả vàng hơn tấm màu mẫu.", trap: "比 + so sánh + 偏 + màu: 比色板偏黄 = ngả vàng hơn mẫu; 批 pī lượng từ 'lô'.", tone: "3-4-4-1-5-2-4-3-4-3-1-2" },
            { id: "son_c02_l02", who: "player", zh: "是不是调漆的时候搞错了？", pinyin: "Shì bu shì tiáo qī de shíhou gǎo cuò le?", vi: "Có phải lúc pha sơn bị nhầm không?", trap: "搞错 gǎocuò = làm sai (错 báo kết quả sai); …的时候 = khi…", tone: "4-5-4-2-1-5-2-5-3-4-5" },
            { id: "son_c02_l03", who: "npc", zh: "有可能，也可能是烤箱温度太高。", pinyin: "Yǒu kěnéng, yě kěnéng shì kǎoxiāng wēndù tài gāo.", vi: "Có thể, cũng có thể nhiệt độ lò sấy quá cao.", trap: "也可能 = cũng có thể; 太 + tính từ = quá…; 烤箱 kǎoxiāng = lò sấy. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-2-3-3-2-4-3-1-1-4-4-1" },
            { id: "son_c02_l04", who: "player", zh: "那用哪个色号对比？", pinyin: "Nà yòng nǎ gè sèhào duìbǐ?", vi: "Vậy dùng mã màu nào để đối chiếu?", trap: "哪个 nǎge = cái nào (nǎ thanh 3), khác 那个 nàge (cái đó); 色号 sèhào = mã màu.", tone: "4-4-3-4-4-4-4-3" },
            { id: "son_c02_l05", who: "npc", zh: "用这块色板，色号是一零八。", pinyin: "Yòng zhè kuài sèbǎn, sèhào shì yāo líng bā.", vi: "Dùng tấm màu này, mã màu là 108.", trap: "Số hiệu đọc từng chữ và số 1 đọc yāo để khỏi nhầm với 7 (qī); 块 kuài = lượng từ miếng/tấm.", tone: "4-4-4-4-3-4-4-4-1-2-1" },
            { id: "son_c02_l06", who: "player", zh: "要在灯光下还是在阳光下看？", pinyin: "Yào zài dēngguāng xià háishi zài yángguāng xià kàn?", vi: "Phải xem dưới đèn hay dưới ánh nắng?", trap: "A还是B = A hay B (hỏi lựa chọn); 在…下 = dưới…", tone: "4-4-1-1-4-2-5-4-2-1-4-4" },
            { id: "son_c02_l07", who: "npc", zh: "两种都要看，因为灯光会影响颜色。", pinyin: "Liǎng zhǒng dōu yào kàn, yīnwèi dēngguāng huì yǐngxiǎng yánsè.", vi: "Phải xem cả hai, vì ánh đèn ảnh hưởng đến màu.", trap: "两种 dùng 两 trước lượng từ; 因为 yīnwèi = vì; 影响 yǐngxiǎng thanh 3-3. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-1-4-4-1-4-1-1-4-3-3-2-4" },
            { id: "son_c02_l08", who: "player", zh: "明白，我重新调一份。", pinyin: "Míngbai, wǒ chóngxīn tiáo yí fèn.", vi: "Hiểu rồi, tôi pha lại một phần.", trap: "重新 chóngxīn: 重 đọc chóng khi là 'lại'; 一份 đọc yí fèn (一 đổi thanh 2 trước thanh 4).", tone: "2-5-3-2-1-2-2-4" },
          ],
        },
    ],
  },
  "a-quan": {
    npc: "a-quan",
    uid: "son_quan",
    phrases: [
      { id: "son_p24", zh: "漆掉了，是不是没打磨好？", pinyin: "Qī diào le, shì bu shì méi dǎmó hǎo?", vi: "Sơn bị tróc, có phải chưa chà nhám kỹ không?", trap: "掉了 = đã tróc; 没打磨好 = chưa chà nhám kỹ (好 báo kết quả tốt).", tone: "1-4-5-4-5-4-2-3-2-3" },
      { id: "son_p25", zh: "底材太脏，油漆附着力会变差。", pinyin: "Dǐcái tài zāng, yóuqī fùzhuólì huì biàn chà.", vi: "Nền quá bẩn, độ bám sơn sẽ kém đi.", trap: "变差 = trở nên kém; 差 đọc chà (kém), không phải chā hay chāi.", tone: "3-2-4-1-2-1-4-2-4-4-4-4" },
      { id: "son_p26", zh: "用百格测试检查附着力。", pinyin: "Yòng bǎigé cèshì jiǎnchá fùzhuólì.", vi: "Dùng thử cắt ô để kiểm độ bám dính.", trap: "用 + phương pháp + động từ: 用百格测试检查…; 附着 đọc fùzhuó.", tone: "4-3-2-4-4-3-2-4-2-4" },
    ],
    conversations: [
        {
          id: "son_c03", topic: "bong-troc",
          zh: "脱落", pinyin: "tuōluò", vi: "Bong tróc",
          trap: "Bong tróc: kiểm tra xử lý nền, chà nhám, hút bụi và thử độ bám dính bằng băng keo.", tone: "1-4",
          lines: [
            { id: "son_c03_l01", who: "npc", zh: "你看，这里的漆一刮就掉。", pinyin: "Nǐ kàn, zhèlǐ de qī yì guā jiù diào.", vi: "{name}, xem này, sơn chỗ này cạo một cái là tróc.", trap: "一…就… = vừa…là…; 一刮 đọc yì guā (一 đổi thanh 4 trước thanh 1); 掉 diào = tróc, rơi.", tone: "3-4-4-3-5-1-4-1-4-4" },
            { id: "son_c03_l02", who: "player", zh: "是附着力有问题吗？", pinyin: "Shì fùzhuólì yǒu wèntí ma?", vi: "Có phải độ bám dính có vấn đề không?", trap: "附着力 fùzhuólì: 着 đọc zhuó, không đọc zhe; 问题 wèntí thanh 4-2.", tone: "4-4-2-4-3-4-2-5" },
            { id: "son_c03_l03", who: "npc", zh: "对，可能是底材没有处理干净。", pinyin: "Duì, kěnéng shì dǐcái méiyǒu chǔlǐ gānjìng.", vi: "Đúng, có thể nền chưa được xử lý sạch.", trap: "没有 + động từ = chưa…; 处理 chǔlǐ thanh 3-3; 干净 gānjìng = sạch. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-2-4-3-2-2-3-3-3-1-4" },
            { id: "son_c03_l04", who: "player", zh: "要不要重新打磨一遍？", pinyin: "Yào bu yào chóngxīn dǎmó yí biàn?", vi: "Có cần chà nhám lại một lượt không?", trap: "重新 chóngxīn = làm lại từ đầu; 打磨 dǎmó; 一遍 đọc yí biàn.", tone: "4-5-4-2-1-3-2-2-4" },
            { id: "son_c03_l05", who: "npc", zh: "要，打磨以后还要除尘，再喷底漆。", pinyin: "Yào, dǎmó yǐhòu hái yào chúchén, zài pēn dǐqī.", vi: "Cần, chà nhám xong còn phải hút bụi, rồi phun sơn lót.", trap: "以后 yǐhòu = sau khi; 还要 = còn phải; 再 zài = rồi tiếp theo.", tone: "4-3-2-3-4-2-4-2-2-4-1-3-1" },
            { id: "son_c03_l06", who: "player", zh: "怎么知道附着力合格？", pinyin: "Zěnme zhīdào fùzhuólì hégé?", vi: "Làm sao biết độ bám dính đạt?", trap: "怎么 + động từ = làm sao…; 知道 zhīdào = biết; 合格 hégé hai thanh 2.", tone: "3-5-1-4-4-2-4-2-2" },
            { id: "son_c03_l07", who: "npc", zh: "做百格测试，用胶带粘一下，看会不会掉。", pinyin: "Zuò bǎigé cèshì, yòng jiāodài zhān yíxià, kàn huì bu huì diào.", vi: "Làm thử cắt ô, dùng băng keo dán lên rồi xé, xem có bị tróc không.", trap: "粘 zhān (dán) khác 粘 nián trong 粘度; 会不会 = có thể … không; 一下 đọc yíxià.", tone: "4-3-2-4-4-4-1-4-1-2-4-4-4-5-4-4" },
            { id: "son_c03_l08", who: "player", zh: "好，我现在就做测试。", pinyin: "Hǎo, wǒ xiànzài jiù zuò cèshì.", vi: "Được, tôi làm thử ngay bây giờ.", trap: "测试 cèshì hai thanh 4 liên tiếp; 就 + động từ = làm ngay.", tone: "3-3-4-4-4-4-4-4" },
          ],
        },
    ],
  },
  "a-ka": {
    npc: "a-ka",
    uid: "son_ka",
    phrases: [
      { id: "son_p27", zh: "表面起泡了，可能有水汽。", pinyin: "Biǎomiàn qǐ pào le, kěnéng yǒu shuǐqì.", vi: "Bề mặt nổi bọt, có thể có hơi nước.", trap: "起泡了 = đã nổi bọt; 可能 kěnéng đặt trước động từ; 水汽 shuǐqì = hơi nước. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-4-3-4-5-3-2-3-3-4" },
      { id: "son_p28", zh: "烤之前要先晾干。", pinyin: "Kǎo zhī qián yào xiān liànggān.", vi: "Trước khi sấy phải phơi khô trước.", trap: "…之前 = trước khi…; 先 đứng trước động từ; 晾 liàng thanh 4.", tone: "3-1-2-4-1-4-1" },
      { id: "son_p29", zh: "喷房的水帘要一直开着。", pinyin: "Pēnfáng de shuǐlián yào yìzhí kāi zhe.", vi: "Màn nước buồng phun phải luôn mở.", trap: "一直 đọc yìzhí (一 đổi thanh 4 trước thanh 2); 开着 = đang mở (着 đọc nhẹ zhe).", tone: "1-2-5-3-2-4-4-2-1-5" },
    ],
    conversations: [
        {
          id: "son_c04", topic: "noi-bot",
          zh: "起泡", pinyin: "qǐpào", vi: "Nổi bọt",
          trap: "Nổi bọt thường do phun quá dày, nền có hơi ẩm hoặc cho vào lò sấy khi chưa kịp phơi khô.", tone: "3-4",
          lines: [
            { id: "son_c04_l01", who: "npc", zh: "这些产品表面起泡了，你知道为什么吗？", pinyin: "Zhè xiē chǎnpǐn biǎomiàn qǐ pào le, nǐ zhīdào wèishénme ma?", vi: "{name}, mặt các sản phẩm này bị nổi bọt, bạn biết vì sao không?", trap: "这些 zhèxiē = những…này; 起泡 qǐ pào = nổi bọt; 为什么 wèishénme. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-1-3-3-3-4-3-4-5-3-1-4-4-2-5-5" },
            { id: "son_c04_l02", who: "player", zh: "是不是喷得太厚了？", pinyin: "Shì bu shì pēn de tài hòu le?", vi: "Có phải phun dày quá không?", trap: "Bổ ngữ trạng thái: động từ + 得 + tính từ (喷得太厚); 得 đọc nhẹ de.", tone: "4-5-4-1-5-4-4-5" },
            { id: "son_c04_l03", who: "npc", zh: "也有可能是底材里有水汽。", pinyin: "Yě yǒu kěnéng shì dǐcái lǐ yǒu shuǐqì.", vi: "Cũng có thể trong nền có hơi nước.", trap: "也有可能 = cũng có thể; 水汽 shuǐqì = hơi ẩm; 底材里 = trong vật liệu nền. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-3-2-4-3-2-3-3-3-4" },
            { id: "son_c04_l04", who: "player", zh: "那要先烘干再喷吗？", pinyin: "Nà yào xiān hōng gān zài pēn ma?", vi: "Vậy phải sấy khô trước rồi mới phun à?", trap: "先…再… = trước…rồi…; 烘干 hōnggān = sấy khô; 那 nà = vậy thì.", tone: "4-4-1-1-1-4-1-5" },
            { id: "son_c04_l05", who: "npc", zh: "对，六十度烘三十分钟，然后冷却。", pinyin: "Duì, liùshí dù hōng sānshí fēnzhōng, ránhòu lěngquè.", vi: "Đúng, sấy 60 độ trong 30 phút rồi để nguội.", trap: "Thời lượng đứng sau động từ: 烘三十分钟; 度 dù = độ; 冷却 lěngquè = làm nguội.", tone: "4-4-2-4-1-1-2-1-1-2-4-3-4" },
            { id: "son_c04_l06", who: "player", zh: "喷完以后，可以马上进烤箱吗？", pinyin: "Pēn wán yǐhòu, kěyǐ mǎshàng jìn kǎoxiāng ma?", vi: "Phun xong có thể cho vào lò sấy ngay không?", trap: "进 + nơi chốn = vào…; 可以 kěyǐ = có thể (được phép); 马上 mǎshàng = ngay. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-2-3-4-3-3-3-4-4-3-1-5" },
            { id: "son_c04_l07", who: "npc", zh: "不可以，要先晾干十分钟，不然也会起泡。", pinyin: "Bù kěyǐ, yào xiān liànggān shí fēnzhōng, bùrán yě huì qǐ pào.", vi: "Không được, phải phơi khô mười phút trước, nếu không cũng sẽ nổi bọt.", trap: "不可以 bù kěyǐ = không được; 晾 liàng thanh 4 (phơi), khác 凉 liáng (mát). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-3-4-1-4-1-2-1-1-4-2-3-4-3-4" },
            { id: "son_c04_l08", who: "player", zh: "明白，我记住了。", pinyin: "Míngbai, wǒ jìzhù le.", vi: "Hiểu rồi, tôi nhớ rồi.", trap: "记住 jìzhù = nhớ kỹ (住 báo kết quả giữ chắc); 了 cuối câu báo đã xong.", tone: "2-5-3-4-4-5" },
          ],
        },
    ],
  },
  "a-dung": {
    npc: "a-dung",
    uid: "son_dung",
    phrases: [
      { id: "son_p30", zh: "这个夹具要换，已经变形了。", pinyin: "Zhège jiājù yào huàn, yǐjīng biànxíng le.", vi: "Đồ gá này phải thay, đã biến dạng rồi.", trap: "已经…了 = đã … rồi; 已经 yǐjīng thanh 3-1; 变形 = biến dạng.", tone: "4-5-1-4-4-4-3-1-4-2-5" },
      { id: "son_p31", zh: "上件的时候不要碰到漆面。", pinyin: "Shàngjiàn de shíhou bú yào pèng dào qīmiàn.", vi: "Khi lên hàng đừng chạm vào mặt sơn.", trap: "碰到 = chạm vào (到 báo kết quả); 不要 đọc bú yào; 漆面 qīmiàn = mặt sơn.", tone: "4-4-5-2-5-2-4-4-4-1-4" },
    ],
    conversations: [
        {
          id: "son_c05", topic: "do-ga",
          zh: "夹具", pinyin: "jiājù", vi: "Đồ gá",
          trap: "Đồ gá (夹具 / 治具) biến dạng làm sản phẩm treo lệch và sơn phủ không đều; lên hàng phải chừa khoảng cách và che kỹ.", tone: "1-4",
          lines: [
            { id: "son_c05_l01", who: "npc", zh: "这个夹具变形了，产品挂不稳。", pinyin: "Zhège jiājù biànxíng le, chǎnpǐn guà bu wěn.", vi: "{name}, đồ gá này biến dạng rồi, sản phẩm treo không vững.", trap: "挂不稳 = bổ ngữ khả năng 'treo không vững'; 稳 wěn thanh 3; 这个 đọc zhège. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-5-1-4-4-2-5-3-3-4-5-3" },
            { id: "son_c05_l02", who: "player", zh: "是不是被烤箱烤坏了？", pinyin: "Shì bu shì bèi kǎoxiāng kǎo huài le?", vi: "Có phải bị lò sấy nướng hỏng không?", trap: "被 + chủ thể + động từ = bị…; 烤坏 = sấy hỏng (坏 huài báo kết quả).", tone: "4-5-4-4-3-1-3-4-5" },
            { id: "son_c05_l03", who: "npc", zh: "对，用了三个月，该换了。", pinyin: "Duì, yòng le sān gè yuè, gāi huàn le.", vi: "Đúng, dùng ba tháng rồi, đến lúc thay.", trap: "三个月 = ba tháng (月 đi với 个); 该…了 = đến lúc phải…", tone: "4-4-5-1-4-4-1-4-5" },
            { id: "son_c05_l04", who: "player", zh: "新的治具在哪里？", pinyin: "Xīn de zhìjù zài nǎlǐ?", vi: "Đồ gá mới ở đâu?", trap: "治具 zhìjù là tiếng xưởng (jig), 夹具 jiājù là từ chuẩn; 哪里 nǎlǐ = ở đâu. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-5-4-4-4-3-3" },
            { id: "son_c05_l05", who: "npc", zh: "在仓库二号架上，先填领用单。", pinyin: "Zài cāngkù èr hào jià shàng, xiān tián lǐngyòng dān.", vi: "Ở kệ số hai trong kho, điền phiếu lĩnh trước.", trap: "二号 dùng 二 (không dùng 两) khi là số thứ tự; 先 + động từ; 仓库 cāngkù thanh 1-4.", tone: "4-1-4-4-4-4-4-1-2-3-4-1" },
            { id: "son_c05_l06", who: "player", zh: "上件的时候要注意什么？", pinyin: "Shàngjiàn de shíhou yào zhùyì shénme?", vi: "Khi lên hàng cần chú ý gì?", trap: "注意什么 = chú ý điều gì; 什么 shénme, chữ me đọc nhẹ; 上件 = gắn sản phẩm lên đồ gá.", tone: "4-4-5-2-5-4-4-4-2-5" },
            { id: "son_c05_l07", who: "npc", zh: "每个产品之间留两厘米，遮蔽的地方贴好胶带。", pinyin: "Měi gè chǎnpǐn zhījiān liú liǎng límǐ, zhēbì de dìfang tiē hǎo jiāodài.", vi: "Giữa các sản phẩm chừa hai cm, chỗ cần che thì dán kỹ băng keo.", trap: "留 liú = chừa; 贴好 = dán cho tốt (好 báo kết quả); 两厘米 dùng 两 trước lượng từ. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-4-3-3-1-1-2-3-2-3-1-4-5-4-5-1-3-1-4" },
            { id: "son_c05_l08", who: "player", zh: "好，我先试挂一个。", pinyin: "Hǎo, wǒ xiān shì guà yí gè.", vi: "Được, tôi thử treo một cái trước.", trap: "先 + 试 + động từ = thử trước; 一个 đọc yí gè (一 đổi thanh 2 trước thanh 4).", tone: "3-3-1-4-4-2-4" },
          ],
        },
    ],
  },
  "a-tuan": {
    npc: "a-tuan",
    uid: "son_tuan",
    phrases: [
      { id: "son_p32", zh: "烤箱温度是八十度，烤三十分钟。", pinyin: "Kǎoxiāng wēndù shì bāshí dù, kǎo sānshí fēnzhōng.", vi: "Nhiệt độ lò sấy 80 độ, sấy 30 phút.", trap: "Số + 度 dù = độ; thời lượng đặt sau động từ: 烤三十分钟.", tone: "3-1-1-4-4-1-2-4-3-1-2-1-1" },
      { id: "son_p33", zh: "没干透不能叠放。", pinyin: "Méi gān tòu bù néng dié fàng.", vi: "Chưa khô hẳn thì không được chồng lên nhau.", trap: "没干透 = chưa khô hẳn (透 báo mức độ hẳn); 不能 đọc bù néng; 叠 dié thanh 2.", tone: "2-1-4-4-2-2-4" },
      { id: "son_p34", zh: "出炉后要等十分钟再拿。", pinyin: "Chūlú hòu yào děng shí fēnzhōng zài ná.", vi: "Ra lò xong phải đợi mười phút rồi mới lấy.", trap: "出炉 chūlú = ra lò; 等…再… = đợi … rồi mới…; 后 hòu đặt sau mệnh đề.", tone: "1-2-4-4-3-2-1-1-4-2" },
    ],
    conversations: [
        {
          id: "son_c06", topic: "say-kho",
          zh: "烘烤", pinyin: "hōngkǎo", vi: "Sấy khô",
          trap: "Sấy khô: phơi cho khô bề mặt trước, rồi mới vào lò; đủ nhiệt độ và đủ thời gian để sơn đóng rắn.", tone: "1-3",
          lines: [
            { id: "son_c06_l01", who: "npc", zh: "刚喷完的产品先放到晾干架上。", pinyin: "Gāng pēn wán de chǎnpǐn xiān fàng dào liànggān jià shàng.", vi: "{name}, sản phẩm vừa phun xong để lên giá phơi trước.", trap: "刚 gāng + động từ = vừa mới…; 放到…上 = đặt lên…; 晾干架 = giá phơi. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-1-2-5-3-3-1-4-4-4-1-4-4" },
            { id: "son_c06_l02", who: "player", zh: "要晾多久才能进烤箱？", pinyin: "Yào liàng duō jiǔ cái néng jìn kǎoxiāng?", vi: "Phải phơi bao lâu mới vào lò sấy được?", trap: "多久 = bao lâu; 才能 = mới có thể (才 nhấn mạnh phải đợi); 晾 liàng thanh 4.", tone: "4-4-1-3-2-2-4-3-1" },
            { id: "son_c06_l03", who: "npc", zh: "表面干了就可以，一般是十分钟。", pinyin: "Biǎomiàn gān le jiù kěyǐ, yìbān shì shí fēnzhōng.", vi: "Bề mặt khô là được, thường là mười phút.", trap: "一般 yìbān = thông thường (一 đổi thanh 4 trước thanh 1); 就可以 = là được. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-4-1-5-4-3-3-4-1-4-2-1-1" },
            { id: "son_c06_l04", who: "player", zh: "烤箱要开到多少度？", pinyin: "Kǎoxiāng yào kāi dào duōshao dù?", vi: "Lò sấy phải mở đến bao nhiêu độ?", trap: "开到 + số độ = bật lên tới…; 烤 kǎo thanh 3 (nướng, sấy).", tone: "3-1-4-1-4-1-5-4" },
            { id: "son_c06_l05", who: "npc", zh: "底漆八十度，面漆一百度，每次三十分钟。", pinyin: "Dǐqī bāshí dù, miànqī yìbǎi dù, měi cì sānshí fēnzhōng.", vi: "Sơn lót 80 độ, sơn phủ 100 độ, mỗi lần 30 phút.", trap: "一百 đọc yì bǎi (一 đổi thanh 4 trước thanh 3); 每次 měi cì = mỗi lần.", tone: "3-1-1-2-4-4-1-4-3-4-3-4-1-2-1-1" },
            { id: "son_c06_l06", who: "player", zh: "温度不够会怎么样？", pinyin: "Wēndù bú gòu huì zěnme yàng?", vi: "Nhiệt độ không đủ thì sẽ ra sao?", trap: "会怎么样 = sẽ thế nào; 不够 đọc bú gòu.", tone: "1-4-2-4-4-3-5-4" },
            { id: "son_c06_l07", who: "npc", zh: "漆没有固化，一碰就有指印。", pinyin: "Qī méiyǒu gùhuà, yí pèng jiù yǒu zhǐyìn.", vi: "Sơn chưa đóng rắn, chạm một cái là có dấu tay.", trap: "一…就… = vừa…là…; 一碰 đọc yí pèng (一 đổi thanh 2 trước thanh 4); 指印 zhǐyìn = dấu vân tay. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-2-3-4-4-2-4-4-3-3-4" },
            { id: "son_c06_l08", who: "player", zh: "我会用定时器，时间到了再开门。", pinyin: "Wǒ huì yòng dìngshíqì, shíjiān dào le zài kāi mén.", vi: "Tôi sẽ dùng đồng hồ hẹn giờ, hết giờ mới mở cửa.", trap: "…了再… = đến lúc … rồi mới…; 定时器 dìngshíqì = đồng hồ hẹn giờ; 会 = sẽ (ý định).", tone: "3-4-4-4-2-4-2-1-4-5-4-1-2" },
          ],
        },
    ],
  },
};
