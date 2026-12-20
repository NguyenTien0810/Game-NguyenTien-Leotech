// src/data/dialog_in.js
// Mẫu câu + hội thoại thực tế Xưởng In (印刷车间). Tương thích dataLoader.js:
// export default = object theo npcId (đúng id trong assets/manifest.json, xưởng "in").
//   npcId -> { npc, uid, phrases: [mẫu câu], conversations: [hội thoại] }
// uid là mã duy nhất toàn game của NPC (in_dung khác son_dung; in_zhuguan khác son_zhuguan).
// Mẫu câu:   id in_p##  | Hội thoại: id in_c## | Lời thoại: id in_c##_l## (who: 'npc' | 'player')
// Trường mỗi mục: id, zh, pinyin, vi, trap (bẫy cho người Việt), tone (thanh điệu từng âm tiết, 5 = thanh nhẹ).
// '{name}' trong vi = tên người chơi, thay khi hiển thị.
// Gói bổ sung: dialog_in_v2.js (id mới, không đè id đã có).

export default {
  "c-lanh": {
    npc: "c-lanh",
    uid: "in_lanh",
    phrases: [
      { id: "in_p01", zh: "请把钢板装到移印机上。", pinyin: "Qǐng bǎ gāngbǎn zhuāng dào yíyìnjī shàng.", vi: "Hãy lắp bản thép lên máy in pad.", trap: "把 + vật + 装到 + nơi chốn: 装 zhuāng = lắp; 移印机 yíyìnjī. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-1-3-1-4-2-4-1-4" },
      { id: "in_p02", zh: "胶头要对准图案。", pinyin: "Jiāotóu yào duìzhǔn tú'àn.", vi: "Đầu pad phải canh đúng hình in.", trap: "对准 duìzhǔn = canh cho đúng (准 báo kết quả chính xác); 图案 tú'àn có dấu nháy giữa hai âm.", tone: "1-2-4-4-3-2-4" },
      { id: "in_p03", zh: "先试印三个，再正式开印。", pinyin: "Xiān shìyìn sān gè, zài zhèngshì kāi yìn.", vi: "Thử in ba cái trước rồi mới in chính thức.", trap: "先…再… = trước…rồi…; 试印 shìyìn = in thử; 正式 zhèngshì = chính thức.", tone: "1-4-4-1-4-4-4-4-1-4" },
      { id: "in_p04", zh: "换颜色要把墨杯洗干净。", pinyin: "Huàn yánsè yào bǎ mòbēi xǐ gānjìng.", vi: "Đổi màu phải rửa sạch cốc mực.", trap: "把 + vật + động từ + kết quả: 把墨杯洗干净; 干净 gānjìng = sạch.", tone: "4-2-4-4-3-4-1-3-1-4" },
    ],
    conversations: [
    ],
  },
  "zhuguan": {
    npc: "zhuguan",
    uid: "in_zhuguan",
    phrases: [
      { id: "in_p05", zh: "首件要主管签字才能量产。", pinyin: "Shǒujiàn yào zhǔguǎn qiān zì cái néng liàngchǎn.", vi: "Mẫu đầu phải có chủ quản ký mới được sản xuất hàng loạt.", trap: "才能 = mới có thể (phải đủ điều kiện trước); 签字 qiānzì = ký tên; 量产 liàngchǎn: 量 đọc liàng. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-4-4-3-3-1-4-2-2-4-3" },
      { id: "in_p06", zh: "今天要印两千个。", pinyin: "Jīntiān yào yìn liǎng qiān gè.", vi: "Hôm nay phải in 2.000 cái.", trap: "两千 dùng 两 trước 千 (liǎng qiān); lượng từ 个 đứng cuối.", tone: "1-1-4-4-3-1-4" },
      { id: "in_p07", zh: "溶剂要放在防火柜里。", pinyin: "Róngjì yào fàng zài fánghuǒ guì lǐ.", vi: "Dung môi phải để trong tủ chống cháy.", trap: "放在 + nơi chốn = đặt ở…; 防火柜 fánghuǒguì = tủ chống cháy; 柜 guì thanh 4.", tone: "2-4-4-4-4-2-3-4-3" },
      { id: "in_p08", zh: "车间里不能抽烟。", pinyin: "Chējiān lǐ bù néng chōu yān.", vi: "Trong xưởng không được hút thuốc.", trap: "不能 đọc bù néng = không được; 抽烟 chōuyān = hút thuốc; 车间 chējiān = xưởng.", tone: "1-1-3-4-2-1-1" },
      { id: "in_p09", zh: "有问题先找组长，再找我。", pinyin: "Yǒu wèntí xiān zhǎo zǔzhǎng, zài zhǎo wǒ.", vi: "Có vấn đề tìm tổ trưởng trước, rồi mới tìm tôi.", trap: "先…再… = trước…rồi…; 找 zhǎo thanh 3 = tìm; 组长 zǔzhǎng: 长 đọc zhǎng. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-4-2-1-3-3-3-4-3-3" },
    ],
    conversations: [
        {
          id: "in_c08", topic: "qc",
          zh: "品检", pinyin: "pǐnjiǎn", vi: "QC kiểm hàng",
          trap: "QC hàng in: kiểm mẫu đầu và ngoại quan, đối chiếu màu với mẫu chuẩn, thử độ bám, hàng không đạt thì làm lại hoặc hủy. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3",
          lines: [
            { id: "in_c08_l01", who: "npc", zh: "这批印刷件要出货，先做首件和外观检查。", pinyin: "Zhè pī yìnshuā jiàn yào chūhuò, xiān zuò shǒujiàn hé wàiguān jiǎnchá.", vi: "{name}, lô hàng in này sắp xuất, kiểm mẫu đầu và ngoại quan trước.", trap: "印刷件 = chi tiết đã in; 出货 chūhuò = xuất hàng; 首件 shǒujiàn = mẫu đầu.", tone: "4-1-4-1-4-4-1-4-1-4-3-4-2-4-1-3-2" },
            { id: "in_c08_l02", who: "player", zh: "外观要看哪些地方？", pinyin: "Wàiguān yào kàn nǎxiē dìfang?", vi: "Ngoại quan cần xem những chỗ nào?", trap: "哪些 nǎxiē = những … nào; 地方 dìfang, chữ fang đọc nhẹ.", tone: "4-1-4-4-3-1-4-5" },
            { id: "in_c08_l03", who: "npc", zh: "看有没有偏位、模糊、缺笔画和露白。", pinyin: "Kàn yǒu méiyǒu piānwèi, móhu, quēbǐhuà hé lòubái.", vi: "Xem có lệch vị trí, nhòe, thiếu nét và lộ trắng không.", trap: "Liệt kê dùng dấu 、 và nối mục cuối bằng 和; 有没有 = có … không; 露白 lòubái = lộ nền trắng.", tone: "4-3-2-3-1-4-2-5-1-3-4-2-4-2" },
            { id: "in_c08_l04", who: "player", zh: "颜色怎么对比？", pinyin: "Yánsè zěnme duìbǐ?", vi: "Màu đối chiếu thế nào?", trap: "对比 duìbǐ = đối chiếu; 怎么 + động từ = làm thế nào.", tone: "2-4-3-5-4-3" },
            { id: "in_c08_l05", who: "npc", zh: "跟样板比，色号要一样，不能偏深或者偏浅。", pinyin: "Gēn yàngbǎn bǐ, sèhào yào yíyàng, bù néng piān shēn huòzhě piān qiǎn.", vi: "So với mẫu, mã màu phải giống, không được ngả đậm hay ngả nhạt.", trap: "偏深 / 偏浅 = ngả đậm / ngả nhạt; 或者 huòzhě = hoặc; 一样 đọc yíyàng. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-4-3-3-4-4-4-2-4-4-2-1-1-4-3-1-3" },
            { id: "in_c08_l06", who: "player", zh: "附着力怎么检查？", pinyin: "Fùzhuólì zěnme jiǎnchá?", vi: "Độ bám kiểm tra thế nào?", trap: "附着力 fùzhuólì; 检查 jiǎnchá; 怎么 + động từ = làm thế nào.", tone: "4-2-4-3-5-3-2" },
            { id: "in_c08_l07", who: "npc", zh: "用胶带测试，每批抽五个，不合格的返工或者报废。", pinyin: "Yòng jiāodài cèshì, měi pī chōu wǔ gè, bù hégé de fǎngōng huòzhě bàofèi.", vi: "Thử bằng băng keo, mỗi lô rút năm cái, cái không đạt thì làm lại hoặc hủy.", trap: "返工 fǎngōng = làm lại; 报废 bàofèi = hủy; 不合格的 = những cái không đạt.", tone: "4-1-4-4-4-3-1-1-3-4-4-2-2-5-3-1-4-3-4-4" },
            { id: "in_c08_l08", who: "player", zh: "明白，我把不良品单独放，等您确认。", pinyin: "Míngbai, wǒ bǎ bùliángpǐn dāndú fàng, děng nín quèrèn.", vi: "Hiểu rồi, tôi để riêng hàng lỗi, đợi anh/chị xác nhận.", trap: "您 nín = kính ngữ của 你; 单独 dāndú = riêng ra; 确认 quèrèn (qu- = q + ü). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "2-5-3-3-4-2-3-1-2-4-3-2-4-4" },
          ],
        },
    ],
  },
  "a-hoa": {
    npc: "a-hoa",
    uid: "in_hoa",
    phrases: [
      { id: "in_p10", zh: "油墨要先搅拌均匀。", pinyin: "Yóumò yào xiān jiǎobàn jūnyún.", vi: "Mực phải khuấy đều trước.", trap: "搅拌均匀 = khuấy cho đều (均匀 jūnyún báo kết quả đều); 先 đứng trước động từ.", tone: "2-4-4-1-3-4-1-2" },
      { id: "in_p11", zh: "胶头每天都要擦干净。", pinyin: "Jiāotóu měi tiān dōu yào cā gānjìng.", vi: "Đầu pad mỗi ngày đều phải lau sạch.", trap: "每天都 = ngày nào cũng; 擦 cā thanh 1 = lau; 擦干净 = lau cho sạch.", tone: "1-2-3-1-1-4-1-1-4" },
      { id: "in_p12", zh: "压力太大，图案会变形。", pinyin: "Yālì tài dà, tú'àn huì biànxíng.", vi: "Áp lực quá lớn, hình in sẽ bị biến dạng.", trap: "太 + tính từ + 会 + hậu quả; 变形 biànxíng = biến dạng.", tone: "1-4-4-4-2-4-4-4-2" },
    ],
    conversations: [
        {
          id: "in_c01", topic: "in-pad",
          zh: "移印", pinyin: "yíyìn", vi: "In pad (tampon)",
          trap: "In pad: lắp bản thép, đổ mực, lắp đầu pad, in thử trên giấy rồi mới canh vị trí và khóa chặt.", tone: "2-4",
          lines: [
            { id: "in_c01_l01", who: "npc", zh: "今天用移印机印黑色商标，你过来看着。", pinyin: "Jīntiān yòng yíyìnjī yìn hēisè shāngbiāo, nǐ guòlái kàn zhe.", vi: "{name}, hôm nay dùng máy in pad in logo màu đen, lại xem đi.", trap: "用 + máy + động từ: 用移印机印; 看着 = xem (着 đọc nhẹ zhe); 商标 shāngbiāo = logo.", tone: "1-1-4-2-4-1-4-1-4-1-1-3-4-2-4-5" },
            { id: "in_c01_l02", who: "player", zh: "先装什么？", pinyin: "Xiān zhuāng shénme?", vi: "Lắp cái gì trước?", trap: "先 + động từ; 什么 shénme, chữ me đọc nhẹ; 装 zhuāng = lắp.", tone: "1-1-2-5" },
            { id: "in_c01_l03", who: "npc", zh: "先装钢板，再倒墨，最后装胶头。", pinyin: "Xiān zhuāng gāngbǎn, zài dào mò, zuìhòu zhuāng jiāotóu.", vi: "Lắp bản thép trước, rồi đổ mực, cuối cùng lắp đầu pad.", trap: "先…再…最后 = trước…rồi…cuối cùng; 倒 dào thanh 4 = đổ (khác dǎo = ngã).", tone: "1-1-1-3-4-4-4-4-4-1-1-2" },
            { id: "in_c01_l04", who: "player", zh: "胶头怎么对准图案？", pinyin: "Jiāotóu zěnme duìzhǔn tú'àn?", vi: "Làm sao canh đầu pad cho đúng hình in?", trap: "怎么 + động từ = làm thế nào; 对准 duìzhǔn; 图案 tú'àn.", tone: "1-2-3-5-4-3-2-4" },
            { id: "in_c01_l05", who: "npc", zh: "先在白纸上试印，看位置对不对。", pinyin: "Xiān zài bái zhǐ shàng shìyìn, kàn wèizhì duì bu duì.", vi: "Thử in lên giấy trắng trước, xem vị trí đúng không.", trap: "在…上 = ở trên…; 试印 shìyìn = in thử; 对不对 = đúng không, chữ giữa đọc nhẹ.", tone: "1-4-2-3-4-4-4-4-4-4-4-5-4" },
            { id: "in_c01_l06", who: "player", zh: "太靠左了，要往右移一点。", pinyin: "Tài kào zuǒ le, yào wǎng yòu yí yìdiǎn.", vi: "Lệch trái quá, phải dịch sang phải một chút.", trap: "太 + tính từ/động từ vị trí = quá…; 往 wǎng + hướng = về phía; 移 yí thanh 2 = dịch.", tone: "4-4-3-5-4-3-4-2-4-3" },
            { id: "in_c01_l07", who: "npc", zh: "对，调好以后锁紧，别再动了。", pinyin: "Duì, tiáo hǎo yǐhòu suǒ jǐn, bié zài dòng le.", vi: "Đúng, chỉnh xong thì khóa chặt, đừng động vào nữa.", trap: "调好 = chỉnh xong (好 báo kết quả); 别再…了 = đừng … nữa; 锁紧 suǒjǐn. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-2-3-3-4-3-3-2-4-4-5" },
            { id: "in_c01_l08", who: "player", zh: "好，我再试印一个。", pinyin: "Hǎo, wǒ zài shìyìn yí gè.", vi: "Được, tôi thử in thêm một cái.", trap: "再 + động từ = làm thêm; 一个 đọc yí gè (一 đổi thanh 2 trước thanh 4).", tone: "3-3-4-4-4-2-4" },
          ],
        },
    ],
  },
  "a-khoa": {
    npc: "a-khoa",
    uid: "in_khoa",
    phrases: [
      { id: "in_p13", zh: "刮刀要斜四十五度刮墨。", pinyin: "Guādāo yào xié sìshíwǔ dù guā mò.", vi: "Dao gạt phải nghiêng 45 độ để gạt mực.", trap: "斜 xié thanh 2 = nghiêng; 四十五度 sìshíwǔ dù; 刮 guā thanh 1 (gạt).", tone: "1-1-4-2-4-2-3-4-1-4" },
      { id: "in_p14", zh: "网版绷得不够紧。", pinyin: "Wǎngbǎn bēng de bú gòu jǐn.", vi: "Lưới căng chưa đủ chặt.", trap: "绷得不够紧 = bổ ngữ trạng thái phủ định; 不够 đọc bú gòu; 绷 bēng thanh 1; 紧 jǐn thanh 3. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-1-5-2-4-3" },
      { id: "in_p15", zh: "网版用完要马上洗掉油墨。", pinyin: "Wǎngbǎn yòng wán yào mǎshàng xǐ diào yóumò.", vi: "Dùng xong lưới phải rửa sạch mực ngay.", trap: "用完 = dùng xong; 洗掉 = rửa bỏ đi (掉 báo kết quả bỏ hết); 马上 đứng trước động từ. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-4-2-4-3-4-3-4-2-4" },
    ],
    conversations: [
        {
          id: "in_c02", topic: "in-lua",
          zh: "丝印", pinyin: "sīyìn", vi: "In lụa",
          trap: "In lụa nhiều màu: chọn mật độ lưới, gạt mực đều một lượt, in xong phơi khô rồi mới in màu kế tiếp.", tone: "1-4",
          lines: [
            { id: "in_c02_l01", who: "npc", zh: "这批外壳要丝印两种颜色，先印白色。", pinyin: "Zhè pī wàiké yào sīyìn liǎng zhǒng yánsè, xiān yìn báisè.", vi: "{name}, lô vỏ này phải in lụa hai màu, in màu trắng trước.", trap: "批 pī lượng từ 'lô'; 两种 dùng 两; 外壳 wàiké = vỏ ngoài (壳 đọc ké). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-1-4-2-4-1-4-3-3-2-4-1-4-2-4" },
            { id: "in_c02_l02", who: "player", zh: "网版已经装好了吗？", pinyin: "Wǎngbǎn yǐjīng zhuāng hǎo le ma?", vi: "Lưới đã lắp xong chưa?", trap: "已经…了 = đã … rồi; 装好 = lắp xong; 已经 yǐjīng thanh 3-1. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-3-1-1-3-5-5" },
            { id: "in_c02_l03", who: "npc", zh: "装好了，你先看一下网目够不够细。", pinyin: "Zhuāng hǎo le, nǐ xiān kàn yíxià wǎngmù gòu bu gòu xì.", vi: "Lắp xong rồi, bạn xem trước mật độ lưới đã đủ mịn chưa.", trap: "够不够 = đủ không; 细 xì thanh 4 = mịn, mảnh; 网目 wǎngmù = mật độ lưới.", tone: "1-3-5-3-1-4-2-4-3-4-4-5-4-4" },
            { id: "in_c02_l04", who: "player", zh: "字很小，要用多少目的网？", pinyin: "Zì hěn xiǎo, yào yòng duōshao mù de wǎng?", vi: "Chữ nhỏ, phải dùng lưới bao nhiêu mắt?", trap: "多少目 = bao nhiêu mắt lưới (目 mù là đơn vị mật độ lưới); 很小 hěn xiǎo thanh 3-3. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-3-4-4-1-5-4-5-3" },
            { id: "in_c02_l05", who: "npc", zh: "三百目左右，墨不要太厚。", pinyin: "Sān bǎi mù zuǒyòu, mò bú yào tài hòu.", vi: "Khoảng 300 mắt, mực đừng dày quá.", trap: "三百 sān bǎi; 左右 zuǒyòu = khoảng; 不要 đọc bú yào; 太厚 = dày quá.", tone: "1-3-4-3-4-4-2-4-4-4" },
            { id: "in_c02_l06", who: "player", zh: "刮刀要用多大的力？", pinyin: "Guādāo yào yòng duō dà de lì?", vi: "Dao gạt phải dùng lực lớn cỡ nào?", trap: "多大 = bao lớn (hỏi mức độ); 的 nối danh từ: 多大的力; 刮刀 guādāo hai thanh 1.", tone: "1-1-4-4-1-4-5-4" },
            { id: "in_c02_l07", who: "npc", zh: "力要均匀，一刀刮过去，不要来回刮。", pinyin: "Lì yào jūnyún, yì dāo guā guòqù, bú yào láihuí guā.", vi: "Lực phải đều, gạt một lượt qua, đừng gạt qua gạt lại.", trap: "一刀 đọc yì dāo (一 đổi thanh 4 trước thanh 1); 刮过去 = gạt qua; 来回 láihuí = qua lại.", tone: "4-4-1-2-4-1-1-4-4-2-4-2-2-1" },
            { id: "in_c02_l08", who: "player", zh: "明白，印完先晾干再印黑色。", pinyin: "Míngbai, yìn wán xiān liànggān zài yìn hēisè.", vi: "Hiểu rồi, in xong phơi khô rồi mới in màu đen.", trap: "印完 = in xong; 先…再… = trước…rồi…; 晾 liàng thanh 4 (phơi).", tone: "2-5-4-2-1-4-1-4-4-1-4" },
          ],
        },
    ],
  },
  "a-thanh": {
    npc: "a-thanh",
    uid: "in_thanh",
    phrases: [
      { id: "in_p16", zh: "图案偏位了，要重新对位。", pinyin: "Tú'àn piānwèi le, yào chóngxīn duìwèi.", vi: "Hình in bị lệch vị trí, phải căn lại.", trap: "偏位 piānwèi = lệch vị trí; 重新 chóngxīn = làm lại; 对位 duìwèi hai thanh 4.", tone: "2-4-1-4-5-4-2-1-4-4" },
      { id: "in_p17", zh: "套印要对准十字线。", pinyin: "Tàoyìn yào duìzhǔn shízìxiàn.", vi: "In chồng màu phải canh đúng đường chữ thập.", trap: "十字线 shízìxiàn = đường chữ thập (dấu căn chỉnh); 对准 duìzhǔn; 套印 tàoyìn hai thanh 4.", tone: "4-4-4-4-3-2-4-4" },
      { id: "in_p18", zh: "定位柱松了，拧紧一点。", pinyin: "Dìngwèi zhù sōng le, níng jǐn yìdiǎn.", vi: "Chốt định vị bị lỏng, vặn chặt thêm chút.", trap: "松 sōng thanh 1 (lỏng), đối nghĩa 紧 jǐn; 拧紧 = vặn chặt; 一点 đọc yìdiǎn.", tone: "4-4-4-1-5-2-3-4-3" },
    ],
    conversations: [
        {
          id: "in_c03", topic: "lech-ban",
          zh: "套印", pinyin: "tàoyìn", vi: "Lệch bản (căn chỉnh màu)",
          trap: "Lệch bản: đo độ lệch, căn lại vị trí, kiểm tra phim và chốt định vị mỗi lần đổi sản phẩm.", tone: "4-4",
          lines: [
            { id: "in_c03_l01", who: "npc", zh: "你看，红色和蓝色没有对齐，偏位了。", pinyin: "Nǐ kàn, hóngsè hé lánsè méiyǒu duìqí, piānwèi le.", vi: "{name}, xem này, màu đỏ và màu xanh không thẳng hàng, bị lệch vị trí rồi.", trap: "对齐 duìqí = thẳng hàng; 没有 + động từ = chưa/không…; 偏位 piānwèi = lệch vị trí.", tone: "3-4-2-4-2-2-4-2-3-4-2-1-4-5" },
            { id: "in_c03_l02", who: "player", zh: "偏了多少？", pinyin: "Piān le duōshao?", vi: "Lệch bao nhiêu?", trap: "偏了 = đã lệch; 多少 duōshao hỏi số lượng; 偏 piān thanh 1.", tone: "1-5-1-5" },
            { id: "in_c03_l03", who: "npc", zh: "往左偏了零点五毫米，要重新对位。", pinyin: "Wǎng zuǒ piān le líng diǎn wǔ háomǐ, yào chóngxīn duìwèi.", vi: "Lệch sang trái 0,5 mm, phải căn lại.", trap: "往左偏 = lệch về bên trái; 零点五 = 0,5; 毫米 háomǐ thanh 2-3; 重新 chóngxīn. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-1-5-2-3-3-2-3-4-2-1-4-4" },
            { id: "in_c03_l04", who: "player", zh: "要不要先看菲林有没有变形？", pinyin: "Yào bu yào xiān kàn fēilín yǒu méiyǒu biànxíng?", vi: "Có cần xem trước phim có bị biến dạng không?", trap: "菲林 fēilín = phim (phiên âm từ 'film'); 有没有 + động từ = có … không; 变形 biànxíng.", tone: "4-5-4-1-4-1-2-3-2-3-4-2" },
            { id: "in_c03_l05", who: "npc", zh: "要，菲林不变形，才能保证套印准。", pinyin: "Yào, fēilín bú biànxíng, cái néng bǎozhèng tàoyìn zhǔn.", vi: "Cần, phim không biến dạng mới đảm bảo in chồng chính xác.", trap: "不变形 đọc bú biànxíng (不 đổi thanh 2 trước thanh 4); 保证 bǎozhèng; 准 zhǔn thanh 3 = chính xác.", tone: "4-1-2-2-4-2-2-2-3-4-4-4-3" },
            { id: "in_c03_l06", who: "player", zh: "定位柱松了，也会偏位吗？", pinyin: "Dìngwèi zhù sōng le, yě huì piānwèi ma?", vi: "Chốt định vị bị lỏng cũng làm lệch vị trí à?", trap: "也会 = cũng sẽ; 松 sōng thanh 1 (lỏng); 定位柱 dìngwèizhù.", tone: "4-4-4-1-5-3-4-1-4-5" },
            { id: "in_c03_l07", who: "npc", zh: "会，每次换产品，都要检查定位。", pinyin: "Huì, měi cì huàn chǎnpǐn, dōu yào jiǎnchá dìngwèi.", vi: "Có, mỗi lần đổi sản phẩm đều phải kiểm tra định vị.", trap: "每次…都… = lần nào cũng…; 会 = có (trả lời 'có thể'). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-4-4-3-3-1-4-3-2-4-4" },
            { id: "in_c03_l08", who: "player", zh: "好，我现在就重新对位。", pinyin: "Hǎo, wǒ xiànzài jiù chóngxīn duìwèi.", vi: "Được, tôi căn lại ngay bây giờ.", trap: "现在就 = ngay bây giờ; 重新 chóngxīn.", tone: "3-3-4-4-4-2-1-4-4" },
          ],
        },
    ],
  },
  "a-truong": {
    npc: "a-truong",
    uid: "in_truong",
    phrases: [
      { id: "in_p19", zh: "油墨太稀，图案会模糊。", pinyin: "Yóumò tài xī, tú'àn huì móhu.", vi: "Mực loãng quá, hình in sẽ bị nhòe.", trap: "稀 xī thanh 1 = loãng; 模糊 móhu = mờ nhòe, chữ hu đọc nhẹ.", tone: "2-4-4-1-2-4-4-2-5" },
      { id: "in_p20", zh: "擦一擦，边缘有渗墨。", pinyin: "Cā yi cā, biānyuán yǒu shènmò.", vi: "Lau thử đi, mép có mực thấm lem.", trap: "擦一擦 lặp động từ = lau thử, chữ 一 đọc nhẹ; 渗墨 shènmò; 边缘 biānyuán.", tone: "1-5-1-1-2-3-4-4" },
      { id: "in_p21", zh: "墨放多了，要用刮刀刮掉。", pinyin: "Mò fàng duō le, yào yòng guādāo guā diào.", vi: "Bỏ mực nhiều quá, phải dùng dao gạt gạt bớt.", trap: "放多了 = lỡ bỏ nhiều; 刮掉 = gạt bỏ; 刮 guā thanh 1.", tone: "4-4-1-5-4-4-1-1-1-4" },
    ],
    conversations: [
        {
          id: "in_c04", topic: "nhoe-muc",
          zh: "模糊", pinyin: "móhu", vi: "Nhòe mực",
          trap: "Nhòe mực: xét độ loãng của mực, áp lực, hành trình và tốc độ; lau sạch đầu pad rồi in lại.", tone: "2-5",
          lines: [
            { id: "in_c04_l01", who: "npc", zh: "这个图案边缘有点模糊，你知道原因吗？", pinyin: "Zhège tú'àn biānyuán yǒu diǎn móhu, nǐ zhīdào yuányīn ma?", vi: "{name}, mép hình in này hơi nhòe, bạn biết nguyên nhân không?", trap: "有点 + tính từ = hơi…; 模糊 móhu; 原因 yuányīn = nguyên nhân; 边缘 biānyuán. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-5-2-4-1-2-3-3-2-5-3-1-4-2-1-5" },
            { id: "in_c04_l02", who: "player", zh: "是不是油墨太稀了？", pinyin: "Shì bu shì yóumò tài xī le?", vi: "Có phải mực loãng quá không?", trap: "太稀了 = loãng quá; 稀 xī thanh 1; 是不是 = có phải…không.", tone: "4-5-4-2-4-4-1-5" },
            { id: "in_c04_l03", who: "npc", zh: "有可能，也可能是压力太大，墨被挤出来了。", pinyin: "Yǒu kěnéng, yě kěnéng shì yālì tài dà, mò bèi jǐ chūlái le.", vi: "Có thể, cũng có thể áp lực quá lớn, mực bị ép tràn ra.", trap: "被 + động từ = bị…; 挤出来 = ép ra; 挤 jǐ thanh 3. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-2-3-3-2-4-1-4-4-4-4-4-3-1-2-5" },
            { id: "in_c04_l04", who: "player", zh: "那先把压力调小，对吗？", pinyin: "Nà xiān bǎ yālì tiáo xiǎo, duì ma?", vi: "Vậy chỉnh áp lực nhỏ lại trước, đúng không?", trap: "把 + vật + động từ + kết quả: 把压力调小; 对吗 dùng để xác nhận.", tone: "4-1-3-1-4-2-3-4-5" },
            { id: "in_c04_l05", who: "npc", zh: "对，再把行程调短一点，速度慢一点。", pinyin: "Duì, zài bǎ xíngchéng tiáo duǎn yìdiǎn, sùdù màn yìdiǎn.", vi: "Đúng, rồi chỉnh hành trình ngắn lại một chút, tốc độ chậm lại một chút.", trap: "行程 xíngchéng = hành trình của đầu pad; 短 duǎn thanh 3 (ngắn); 慢 màn thanh 4.", tone: "4-4-3-2-2-2-3-4-3-4-4-4-4-3" },
            { id: "in_c04_l06", who: "player", zh: "边缘还有一点渗墨，怎么办？", pinyin: "Biānyuán hái yǒu yìdiǎn shènmò, zěnme bàn?", vi: "Mép vẫn còn chút mực thấm lem, làm sao?", trap: "还有 = vẫn còn; 渗 shèn thanh 4 = thấm; 怎么办 = làm sao.", tone: "1-2-2-3-4-3-4-4-3-5-4" },
            { id: "in_c04_l07", who: "npc", zh: "用无尘布蘸酒精，把胶头擦干净再印。", pinyin: "Yòng wúchénbù zhàn jiǔjīng, bǎ jiāotóu cā gānjìng zài yìn.", vi: "Dùng giẻ không bụi chấm cồn, lau sạch đầu pad rồi in.", trap: "蘸 zhàn thanh 4 = chấm, nhúng; 把…擦干净 = lau cho sạch; 无尘布 wúchénbù.", tone: "4-2-2-4-4-3-1-3-1-2-1-1-4-4-4" },
            { id: "in_c04_l08", who: "player", zh: "好，这次印出来很清楚了！", pinyin: "Hǎo, zhè cì yìn chūlái hěn qīngchu le!", vi: "Được, lần này in ra rất rõ rồi!", trap: "印出来 = in ra (出来 báo kết quả hiện ra); 清楚 qīngchu = rõ ràng; 很 hěn thanh 3.", tone: "3-4-4-4-1-2-3-1-5-5" },
          ],
        },
    ],
  },
  "a-chi": {
    npc: "a-chi",
    uid: "in_chi",
    phrases: [
      { id: "in_p22", zh: "这个字缺了一笔。", pinyin: "Zhège zì quē le yì bǐ.", vi: "Chữ này thiếu mất một nét.", trap: "缺了一笔 = thiếu một nét; 一笔 đọc yì bǐ (一 đổi thanh 4 trước thanh 3); 笔 bǐ thanh 3.", tone: "4-5-4-1-5-4-3" },
      { id: "in_p23", zh: "钢板上的墨没有填满。", pinyin: "Gāngbǎn shàng de mò méiyǒu tián mǎn.", vi: "Mực trên bản thép chưa lấp đầy.", trap: "填满 tiánmǎn = lấp đầy (满 báo kết quả đầy); 没有 + động từ = chưa…", tone: "1-3-4-5-4-2-3-2-3" },
      { id: "in_p24", zh: "线条断了，检查一下钢板。", pinyin: "Xiàntiáo duàn le, jiǎnchá yíxià gāngbǎn.", vi: "Nét bị đứt, kiểm tra bản thép xem sao.", trap: "线条 xiàntiáo = nét, đường; 断 duàn thanh 4 (đứt); 一下 đọc yíxià.", tone: "4-2-4-5-3-2-2-4-1-3" },
    ],
    conversations: [
        {
          id: "in_c05", topic: "thieu-net",
          zh: "缺笔画", pinyin: "quēbǐhuà", vi: "Thiếu nét",
          trap: "Thiếu nét: xét mực chưa lấp đầy bản thép hoặc bản khắc quá nông; dừng máy, nhặt hàng lỗi và báo tổ trưởng.", tone: "1-3-4",
          lines: [
            { id: "in_c05_l01", who: "npc", zh: "你看，这个字缺了一笔，是不是漏印？", pinyin: "Nǐ kàn, zhège zì quē le yì bǐ, shì bu shì lòuyìn?", vi: "{name}, xem này, chữ này thiếu một nét, có phải sót in không?", trap: "缺了一笔 = thiếu một nét; 一笔 đọc yì bǐ; 漏印 lòuyìn = sót in.", tone: "3-4-4-5-4-1-5-4-3-4-5-4-4-4" },
            { id: "in_c05_l02", who: "player", zh: "可能钢板上的墨没有填满。", pinyin: "Kěnéng gāngbǎn shàng de mò méiyǒu tián mǎn.", vi: "Có thể mực trên bản thép chưa lấp đầy.", trap: "可能 đặt trước động từ; 填满 tiánmǎn = lấp đầy; 没有 + động từ = chưa…", tone: "3-2-1-3-4-5-4-2-3-2-3" },
            { id: "in_c05_l03", who: "npc", zh: "对，也可能是钢板太浅了，墨存不住。", pinyin: "Duì, yě kěnéng shì gāngbǎn tài qiǎn le, mò cún bu zhù.", vi: "Đúng, cũng có thể bản thép khắc quá nông, mực không giữ được.", trap: "存不住 = bổ ngữ khả năng 'không giữ được'; 浅 qiǎn thanh 3 = nông/nhạt; 存 cún thanh 2. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-3-2-4-1-3-4-3-5-4-2-5-4" },
            { id: "in_c05_l04", who: "player", zh: "钢板可以重新做吗？", pinyin: "Gāngbǎn kěyǐ chóngxīn zuò ma?", vi: "Bản thép có thể làm lại không?", trap: "重新 chóngxīn = làm lại; 可以 kěyǐ = có thể; 做 zuò thanh 4 = làm. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-3-3-3-2-1-4-5" },
            { id: "in_c05_l05", who: "npc", zh: "可以，我先拍照，发给工程部。", pinyin: "Kěyǐ, wǒ xiān pāizhào, fā gěi gōngchéng bù.", vi: "Được, tôi chụp ảnh trước rồi gửi bộ phận kỹ thuật.", trap: "发给 = gửi cho; 工程部 gōngchéngbù = bộ phận kỹ thuật; 拍照 pāizhào = chụp ảnh. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-3-1-1-4-1-3-1-2-4" },
            { id: "in_c05_l06", who: "player", zh: "现在这一批怎么办？", pinyin: "Xiànzài zhè yì pī zěnme bàn?", vi: "Lô hiện tại thì làm sao?", trap: "这一批 đọc zhè yì pī (一 đổi thanh 4 trước thanh 1); 怎么办 = làm sao.", tone: "4-4-4-4-1-3-5-4" },
            { id: "in_c05_l07", who: "npc", zh: "先停机，把缺笔画的挑出来，放进不良品筐。", pinyin: "Xiān tíngjī, bǎ quēbǐhuà de tiāo chūlái, fàngjìn bùliángpǐn kuāng.", vi: "Dừng máy trước, nhặt những cái thiếu nét ra, bỏ vào rổ hàng lỗi.", trap: "挑出来 = nhặt ra; 缺笔画的 = những cái thiếu nét; 放进 = bỏ vào.", tone: "1-2-1-3-1-3-4-5-1-1-2-4-4-4-2-3-1" },
            { id: "in_c05_l08", who: "player", zh: "明白，我马上去通知组长。", pinyin: "Míngbai, wǒ mǎshàng qù tōngzhī zǔzhǎng.", vi: "Hiểu rồi, tôi đi báo tổ trưởng ngay.", trap: "通知 tōngzhī = thông báo; 组长 zǔzhǎng; 马上 mǎshàng đứng trước động từ. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "2-5-3-3-4-4-1-1-3-3" },
          ],
        },
    ],
  },
  "a-sy": {
    npc: "a-sy",
    uid: "in_sy",
    phrases: [
      { id: "in_p25", zh: "开油水不要加太多。", pinyin: "Kāiyóushuǐ bú yào jiā tài duō.", vi: "Đừng thêm dung môi quá nhiều.", trap: "不要 đọc bú yào; 加太多 = thêm nhiều quá; 开油水 kāiyóushuǐ = dung môi pha mực.", tone: "1-2-3-2-4-1-4-1" },
      { id: "in_p26", zh: "用酒精擦，不要用溶剂。", pinyin: "Yòng jiǔjīng cā, bú yào yòng róngjì.", vi: "Lau bằng cồn, đừng dùng dung môi.", trap: "用…擦 = dùng … lau; 酒精 jiǔjīng thanh 3-1; 溶剂 róngjì thanh 2-4.", tone: "4-3-1-1-2-4-4-2-4" },
      { id: "in_p27", zh: "溶剂易燃，离火远一点。", pinyin: "Róngjì yìrán, lí huǒ yuǎn yìdiǎn.", vi: "Dung môi dễ cháy, để xa lửa một chút.", trap: "离 lí + nơi + 远 = cách xa…; 易燃 yìrán = dễ cháy; 一点 đọc yìdiǎn. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "2-4-4-2-2-3-3-4-3" },
    ],
    conversations: [
        {
          id: "in_c06", topic: "dung-moi",
          zh: "溶剂", pinyin: "róngjì", vi: "Dung môi",
          trap: "Dung môi: dùng đúng loại cho đúng việc, đậy nắp ngay, cất trong tủ chống cháy và đeo đồ bảo hộ.", tone: "2-4",
          lines: [
            { id: "in_c06_l01", who: "npc", zh: "擦钢板的时候，只能用指定的溶剂。", pinyin: "Cā gāngbǎn de shíhou, zhǐ néng yòng zhǐdìng de róngjì.", vi: "{name}, khi lau bản thép chỉ được dùng dung môi chỉ định.", trap: "只能 = chỉ được; 指定 zhǐdìng = chỉ định; …的时候 = khi…", tone: "1-1-3-5-2-5-3-2-4-3-4-5-2-4" },
            { id: "in_c06_l02", who: "player", zh: "开油水和酒精有什么不一样？", pinyin: "Kāiyóushuǐ hé jiǔjīng yǒu shénme bù yíyàng?", vi: "Dung môi pha mực và cồn khác nhau chỗ nào?", trap: "不一样 đọc bù yíyàng = không giống nhau; 一样 yíyàng; 开油水 kāiyóushuǐ.", tone: "1-2-3-2-3-1-3-2-5-4-2-4" },
            { id: "in_c06_l03", who: "npc", zh: "开油水是调墨用的，酒精是擦洗用的。", pinyin: "Kāiyóushuǐ shì tiáo mò yòng de, jiǔjīng shì cāxǐ yòng de.", vi: "Dung môi pha mực dùng để pha mực, cồn dùng để lau rửa.", trap: "…用的 = dùng để…; 调墨 tiáo mò = pha mực (调 tiáo); 擦洗 cāxǐ = lau rửa.", tone: "1-2-3-4-2-4-4-5-3-1-4-1-3-4-5" },
            { id: "in_c06_l04", who: "player", zh: "溶剂挥发很快，要盖盖子吗？", pinyin: "Róngjì huīfā hěn kuài, yào gài gàizi ma?", vi: "Dung môi bay hơi rất nhanh, có phải đậy nắp không?", trap: "盖盖子 = đậy nắp (盖 gài thanh 4, vừa là động từ vừa là danh từ 盖子); 挥发 huīfā hai thanh 1.", tone: "2-4-1-1-3-4-4-4-4-5-5" },
            { id: "in_c06_l05", who: "npc", zh: "要，用完马上盖好，不然墨会变稠。", pinyin: "Yào, yòng wán mǎshàng gài hǎo, bùrán mò huì biàn chóu.", vi: "Phải, dùng xong đậy kỹ ngay, nếu không mực sẽ đặc lại.", trap: "盖好 = đậy kỹ; 不然 = nếu không thì; 稠 chóu thanh 2 = đặc, sệt.", tone: "4-4-2-3-4-4-3-4-2-4-4-4-2" },
            { id: "in_c06_l06", who: "player", zh: "溶剂放在哪里最安全？", pinyin: "Róngjì fàng zài nǎlǐ zuì ānquán?", vi: "Để dung môi ở đâu an toàn nhất?", trap: "最 + tính từ = nhất; 放在哪里 = đặt ở đâu; 安全 ānquán thanh 1-2. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "2-4-4-4-3-3-4-1-2" },
            { id: "in_c06_l07", who: "npc", zh: "放在防火柜里，远离火源和静电。", pinyin: "Fàng zài fánghuǒ guì lǐ, yuǎnlí huǒyuán hé jìngdiàn.", vi: "Để trong tủ chống cháy, xa nguồn lửa và tĩnh điện.", trap: "远离 yuǎnlí = tránh xa; 火源 huǒyuán = nguồn lửa; 静电 jìngdiàn.", tone: "4-4-2-3-4-3-3-2-3-2-2-4-4" },
            { id: "in_c06_l08", who: "player", zh: "好，我戴好口罩和手套再擦。", pinyin: "Hǎo, wǒ dài hǎo kǒuzhào hé shǒutào zài cā.", vi: "Được, tôi đeo khẩu trang và găng tay cẩn thận rồi mới lau.", trap: "戴 dài thanh 4 = đeo; 戴好…再… = đeo xong rồi mới…; 和 hé = và. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-4-3-3-4-2-3-4-4-1" },
          ],
        },
    ],
  },
  "a-dung": {
    npc: "a-dung",
    uid: "in_dung",
    phrases: [
      { id: "in_p28", zh: "机台号写清楚再交接。", pinyin: "Jītái hào xiě qīngchu zài jiāojiē.", vi: "Ghi rõ số máy rồi mới bàn giao.", trap: "写清楚 = viết rõ ràng (清楚 qīngchu, chữ chu đọc nhẹ); 交接 jiāojiē = bàn giao ca.", tone: "1-2-4-3-1-5-4-1-1" },
      { id: "in_p29", zh: "颜色跟样板差不多，但是有点浅。", pinyin: "Yánsè gēn yàngbǎn chà bu duō, dànshì yǒu diǎn qiǎn.", vi: "Màu gần giống mẫu, nhưng hơi nhạt.", trap: "差不多 chàbuduō = gần giống (差 đọc chà); 有点 + tính từ = hơi…; 浅 qiǎn thanh 3 = nhạt. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "2-4-1-4-3-4-5-1-4-4-3-3-3" },
      { id: "in_p30", zh: "做完要把网版放回架子上。", pinyin: "Zuò wán yào bǎ wǎngbǎn fàng huí jiàzi shàng.", vi: "Làm xong phải đặt lưới về giá.", trap: "放回 = đặt trả về; 架子 jiàzi (chữ zi đọc nhẹ); 把 + vật + động từ + hướng. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-2-4-3-3-3-4-2-4-5-4" },
    ],
    conversations: [
    ],
  },
  "a-nghia": {
    npc: "a-nghia",
    uid: "in_nghia",
    phrases: [
      { id: "in_p31", zh: "墨层附着力不够，用手一擦就掉。", pinyin: "Mòcéng fùzhuólì bú gòu, yòng shǒu yì cā jiù diào.", vi: "Lớp mực bám chưa đủ, lấy tay chà là tróc.", trap: "墨层 mòcéng = lớp mực; 一…就… = vừa…là…; 一擦 đọc yì cā (一 đổi thanh 4 trước thanh 1).", tone: "4-2-4-2-4-2-4-4-3-4-1-4-4" },
      { id: "in_p32", zh: "烘干以后再做附着力测试。", pinyin: "Hōnggān yǐhòu zài zuò fùzhuólì cèshì.", vi: "Sấy khô xong mới thử độ bám.", trap: "…以后再… = sau khi … rồi mới…; 烘干 hōnggān hai thanh 1.", tone: "1-1-3-4-4-4-4-2-4-4-4" },
      { id: "in_p33", zh: "胶带贴上去，用力按平，再撕下来。", pinyin: "Jiāodài tiē shàngqù, yòng lì àn píng, zài sī xiàlái.", vi: "Dán băng keo lên, ấn mạnh cho phẳng rồi xé ra.", trap: "贴上去 / 撕下来 = hướng lên / hướng xuống; 按平 = ấn cho phẳng; 撕 sī thanh 1.", tone: "1-4-1-4-4-4-4-4-2-4-1-4-2" },
      { id: "in_p34", zh: "固化剂要按比例加。", pinyin: "Gùhuàjì yào àn bǐlì jiā.", vi: "Chất đóng rắn phải thêm theo tỷ lệ.", trap: "按比例 = theo tỷ lệ; 固化剂 gùhuàjì ba thanh 4; 加 jiā thanh 1.", tone: "4-4-4-4-4-3-4-1" },
    ],
    conversations: [
        {
          id: "in_c07", topic: "do-bam-muc",
          zh: "附着力", pinyin: "fùzhuólì", vi: "Độ bám mực",
          trap: "Độ bám mực: bề mặt phải sạch dầu, sấy đủ, thêm chất đóng rắn đúng tỷ lệ và thử băng keo trước khi in tiếp.", tone: "4-2-4",
          lines: [
            { id: "in_c07_l01", who: "npc", zh: "这批印刷的字，指甲一刮就掉墨。", pinyin: "Zhè pī yìnshuā de zì, zhǐjia yì guā jiù diào mò.", vi: "{name}, chữ in lô này, lấy móng tay cạo là tróc mực.", trap: "指甲 zhǐjia (chữ jia đọc nhẹ); 一刮就掉 = cạo một cái là tróc; 一刮 đọc yì guā.", tone: "4-1-4-1-5-4-3-5-4-1-4-4-4" },
            { id: "in_c07_l02", who: "player", zh: "是附着力不够吗？", pinyin: "Shì fùzhuólì bú gòu ma?", vi: "Có phải độ bám không đủ không?", trap: "附着力 fùzhuólì: 着 đọc zhuó; 不够 đọc bú gòu.", tone: "4-4-2-4-2-4-5" },
            { id: "in_c07_l03", who: "npc", zh: "对，可能是产品表面有油，没有擦干净。", pinyin: "Duì, kěnéng shì chǎnpǐn biǎomiàn yǒu yóu, méiyǒu cā gānjìng.", vi: "Đúng, có thể bề mặt sản phẩm có dầu, chưa lau sạch.", trap: "有油 yǒu yóu = có dầu; 没有擦干净 = chưa lau sạch; 表面 biǎomiàn = bề mặt. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-2-4-3-3-3-4-3-2-2-3-1-1-4" },
            { id: "in_c07_l04", who: "player", zh: "要用酒精擦一遍再印吗？", pinyin: "Yào yòng jiǔjīng cā yí biàn zài yìn ma?", vi: "Có cần lau bằng cồn một lượt rồi mới in không?", trap: "擦一遍 đọc cā yí biàn (一 đổi thanh 2 trước thanh 4); …再… = rồi mới…", tone: "4-4-3-1-1-2-4-4-4-5" },
            { id: "in_c07_l05", who: "npc", zh: "要，印完还要烘干，温度不够也会掉。", pinyin: "Yào, yìn wán hái yào hōnggān, wēndù bú gòu yě huì diào.", vi: "Cần, in xong còn phải sấy khô, nhiệt độ không đủ cũng sẽ tróc.", trap: "还要 = còn phải; 烘干 hōnggān; 不够 đọc bú gòu; 也会 = cũng sẽ.", tone: "4-4-2-2-4-1-1-1-4-2-4-3-4-4" },
            { id: "in_c07_l06", who: "player", zh: "固化剂是不是也要加？", pinyin: "Gùhuàjì shì bu shì yě yào jiā?", vi: "Chất đóng rắn có phải cũng cần thêm không?", trap: "也要 = cũng cần; 固化剂 gùhuàjì; 是不是 shì bu shì.", tone: "4-4-4-4-5-4-3-4-1" },
            { id: "in_c07_l07", who: "npc", zh: "要，按比例加，再做胶带测试。", pinyin: "Yào, àn bǐlì jiā, zài zuò jiāodài cèshì.", vi: "Cần, thêm theo tỷ lệ, rồi làm thử băng keo.", trap: "胶带测试 jiāodài cèshì = thử băng keo; 按比例 = theo tỷ lệ; 再 = rồi.", tone: "4-4-3-4-1-4-4-1-4-4-4" },
            { id: "in_c07_l08", who: "player", zh: "好，测试合格才能继续印。", pinyin: "Hǎo, cèshì hégé cái néng jìxù yìn.", vi: "Được, thử đạt mới được tiếp tục in.", trap: "才能 = mới có thể; 合格 hégé; 继续 jìxù = tiếp tục.", tone: "3-4-4-2-2-2-2-4-4-4" },
          ],
        },
    ],
  },
};
