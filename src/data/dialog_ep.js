// src/data/dialog_ep.js
// Mẫu câu + hội thoại thực tế Xưởng Ép Nhựa (注塑车间). Tương thích dataLoader.js:
// export default = object theo npcId (đúng id trong assets/manifest.json, xưởng "ep-nhua").
//   npcId -> { npc, phrases: [mẫu câu], conversations: [hội thoại] }
// Mẫu câu:   id ep_p##  | Hội thoại: id ep_c## | Lời thoại: id ep_c##_l## (who: 'npc' | 'player')
// Trường mỗi mục: id, zh, pinyin, vi, trap (bẫy cho người Việt), tone (thanh điệu từng âm tiết, 5 = thanh nhẹ).
// '{name}' trong vi = tên người chơi, thay khi hiển thị.
// Gói bổ sung: dialog_ep_v2.js (id mới, không đè id đã có).

export default {
  "a-hieu": {
    npc: "a-hieu",
    phrases: [
      { id: "ep_p01", zh: "请再说一遍。", pinyin: "Qǐng zài shuō yí biàn.", vi: "Xin nói lại một lần nữa.", trap: "一遍 đọc yí biàn: 一 đổi thanh 2 trước thanh 4; 遍 là lượng từ 'một lượt'.", tone: "3-4-1-2-4" },
      { id: "ep_p02", zh: "我听不懂，请说慢一点。", pinyin: "Wǒ tīng bu dǒng, qǐng shuō màn yìdiǎn.", vi: "Tôi nghe không hiểu, xin nói chậm một chút.", trap: "听不懂 là bổ ngữ khả năng 'nghe không hiểu', 不 đọc nhẹ; 一点 đọc yìdiǎn.", tone: "3-1-5-3-3-1-4-4-3" },
    ],
    conversations: [
    ],
  },
  "a-tuong": {
    npc: "a-tuong",
    phrases: [
      { id: "ep_p03", zh: "首件检查合格了吗？", pinyin: "Shǒujiàn jiǎnchá hégé le ma?", vi: "Kiểm tra mẫu đầu đã đạt chưa?", trap: "了 + 吗 hỏi 'đã … chưa'; 合格 hégé hai âm thanh 2 lên giọng liên tiếp.", tone: "3-4-3-2-2-2-5-5" },
      { id: "ep_p04", zh: "不良品放红色筐里。", pinyin: "Bùliángpǐn fàng hóngsè kuāng lǐ.", vi: "Hàng lỗi bỏ vào rổ đỏ.", trap: "Trật tự: vật + 放 + nơi chốn (放红色筐里); 不 giữ bù vì liền sau là thanh 2.", tone: "4-2-3-4-2-4-1-3" },
    ],
    conversations: [
        {
          id: "ep_c07", topic: "qc",
          zh: "品检", pinyin: "pǐnjiǎn", vi: "QC kiểm hàng",
          trap: "Quy trình QC: kiểm ngoại quan, đo kích thước theo giờ, dán nhãn đỏ và tách hàng lỗi. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3",
          lines: [
            { id: "ep_c07_l01", who: "npc", zh: "这批货要全检，你来帮我。", pinyin: "Zhè pī huò yào quánjiǎn, nǐ lái bāng wǒ.", vi: "{name}, lô hàng này phải kiểm toàn bộ, giúp tôi nhé.", trap: "批 pī là lượng từ 'lô'; 全检 = kiểm toàn bộ, khác 抽检 (lấy mẫu).", tone: "4-1-4-4-2-3-3-2-1-3" },
            { id: "ep_c07_l02", who: "player", zh: "先看哪些地方？", pinyin: "Xiān kàn nǎxiē dìfang?", vi: "Xem những chỗ nào trước?", trap: "哪些 nǎxiē = những … nào; 地方 dìfang, chữ fang đọc nhẹ.", tone: "1-4-3-1-4-5" },
            { id: "ep_c07_l03", who: "npc", zh: "先看外观：有没有披锋、黑点、缩水、色差。", pinyin: "Xiān kàn wàiguān: yǒu méiyǒu pīfēng, hēidiǎn, suōshuǐ, sèchā.", vi: "Xem ngoại quan trước: có ba via, đốm đen, lõm, lệch màu không.", trap: "Liệt kê dùng dấu 、 (ngắt ý) giữa các mục; 外观 wàiguān = ngoại quan.", tone: "1-4-4-1-3-2-3-1-1-1-3-1-3-4-1" },
            { id: "ep_c07_l04", who: "player", zh: "尺寸怎么量？", pinyin: "Chǐcun zěnme liáng?", vi: "Kích thước đo thế nào?", trap: "怎么 + động từ = làm thế nào; 量 liáng thanh 2 = đo (khác liàng = lượng).", tone: "3-5-3-5-2" },
            { id: "ep_c07_l05", who: "npc", zh: "用卡尺量，每小时量五个。", pinyin: "Yòng kǎchǐ liáng, měi xiǎoshí liáng wǔ gè.", vi: "Dùng thước kẹp đo, mỗi giờ đo năm cái.", trap: "用 + dụng cụ + động từ (用卡尺量); 每小时 = mỗi giờ; 五个 = năm cái. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-3-2-3-3-2-2-3-4" },
            { id: "ep_c07_l06", who: "player", zh: "这个超出公差零点一毫米，怎么办？", pinyin: "Zhège chāochū gōngchā líng diǎn yī háomǐ, zěnme bàn?", vi: "Cái này vượt dung sai 0,1 mm, làm sao đây?", trap: "Khi đọc số, 一 giữ thanh 1 (零点一 líng diǎn yī); 怎么办 = làm sao đây.", tone: "4-5-1-1-1-1-2-3-1-2-3-3-5-4" },
            { id: "ep_c07_l07", who: "npc", zh: "贴红标签，放进不良品筐，不能出货。", pinyin: "Tiē hóng biāoqiān, fàngjìn bùliángpǐn kuāng, bù néng chūhuò.", vi: "Dán nhãn đỏ, bỏ vào rổ hàng lỗi, không được xuất hàng.", trap: "贴 tiē = dán (thanh 1); 不能 đọc bù néng + động từ = không được…; 出货 = xuất hàng.", tone: "1-2-1-1-4-4-4-2-3-1-4-2-1-4" },
            { id: "ep_c07_l08", who: "player", zh: "好的，良品放蓝色筐里，对吗？", pinyin: "Hǎo de, liángpǐn fàng lánsè kuāng lǐ, duì ma?", vi: "Vâng, hàng đạt bỏ vào rổ xanh, đúng không?", trap: "…对吗？ dùng để xác nhận lại; 良品 và 不良品 đối lập nhau.", tone: "3-5-2-3-4-2-4-1-3-4-5" },
          ],
        },
    ],
  },
  "a-thuan": {
    npc: "a-thuan",
    phrases: [
      { id: "ep_p05", zh: "请把模具放到机台上。", pinyin: "Qǐng bǎ mújù fàngdào jītái shàng.", vi: "Hãy đặt khuôn lên máy.", trap: "Cấu trúc 把 + vật + động từ + kết quả: 把模具放到…; đừng nói 放模具到机台上 như tiếng Việt. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-2-4-4-4-1-2-4" },
      { id: "ep_p06", zh: "现在开始换模。", pinyin: "Xiànzài kāishǐ huànmú.", vi: "Bây giờ bắt đầu đổi khuôn.", trap: "现在 hai thanh 4; 开始 + động từ không cần thêm 'để'.", tone: "4-4-1-3-4-2" },
      { id: "ep_p07", zh: "模具要先预热。", pinyin: "Mújù yào xiān yùrè.", vi: "Khuôn phải làm nóng trước.", trap: "先 (trước) đặt trước động từ: 先预热; không đặt cuối câu như tiếng Việt.", tone: "2-4-4-1-4-4" },
    ],
    conversations: [
        {
          id: "ep_c01", topic: "chuyen-khuon",
          zh: "换模", pinyin: "huànmú", vi: "Chuyển khuôn",
          trap: "Bốn từ khóa của buổi chuyển khuôn: 关机、开模、吊下来、预热.", tone: "4-2",
          lines: [
            { id: "ep_c01_l01", who: "npc", zh: "新来的，今天要换模，你过来帮忙。", pinyin: "Xīn lái de, jīntiān yào huànmú, nǐ guòlái bāngmáng.", vi: "{name}, hôm nay phải đổi khuôn, lại đây giúp một tay.", trap: "新来的 = người mới, 的 đọc nhẹ; 过来 = lại đây.", tone: "1-2-5-1-1-4-4-2-3-4-2-1-2" },
            { id: "ep_c01_l02", who: "player", zh: "好的，我先关机吗？", pinyin: "Hǎo de, wǒ xiān guānjī ma?", vi: "Vâng, tôi tắt máy trước nhé?", trap: "先 đứng trước động từ: 先关机; kết câu bằng 吗 để hỏi xác nhận.", tone: "3-5-3-1-1-1-5" },
            { id: "ep_c01_l03", who: "npc", zh: "对，先关机，再开模，把旧模具吊下来。", pinyin: "Duì, xiān guānjī, zài kāimú, bǎ jiù mújù diào xiàlái.", vi: "Đúng, tắt máy trước, rồi mở khuôn, cẩu khuôn cũ xuống.", trap: "再 (rồi tiếp theo) và 在 (ở) cùng đọc zài, phân biệt bằng chữ và ngữ cảnh; 旧 jiù thanh 4.", tone: "4-1-1-1-4-1-2-3-4-2-4-4-4-2" },
            { id: "ep_c01_l04", who: "player", zh: "新模具在哪里？", pinyin: "Xīn mújù zài nǎlǐ?", vi: "Khuôn mới ở đâu?", trap: "哪里 nǎlǐ = ở đâu (thanh 3), khác 那里 nàlǐ = ở đó (thanh 4). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-2-4-4-3-3" },
            { id: "ep_c01_l05", who: "npc", zh: "在模具架第三层，编号是三零二。", pinyin: "Zài mújùjià dì sān céng, biānhào shì sān líng èr.", vi: "Ở tầng ba của giá khuôn, số hiệu là 302.", trap: "Số thứ tự: 第 + số + lượng từ (第三层); đọc số hiệu từng chữ: sān líng èr.", tone: "4-2-4-4-4-1-2-1-4-4-1-2-4" },
            { id: "ep_c01_l06", who: "player", zh: "找到了。要不要先预热？", pinyin: "Zhǎodào le. Yào bu yào xiān yùrè?", vi: "Tìm thấy rồi. Có cần làm nóng trước không?", trap: "找到 = tìm được (到 báo kết quả); 要不要 = có cần không, chữ giữa đọc nhẹ.", tone: "3-4-5-4-5-4-1-4-4" },
            { id: "ep_c01_l07", who: "npc", zh: "要，预热到六十度，然后锁紧螺丝。", pinyin: "Yào, yùrè dào liùshí dù, ránhòu suǒjǐn luósī.", vi: "Cần, làm nóng đến 60 độ rồi siết chặt ốc.", trap: "然后 ránhòu = sau đó; 到 + mức độ: 预热到六十度. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-4-4-4-4-2-4-2-4-3-3-2-1" },
            { id: "ep_c01_l08", who: "player", zh: "好了，可以试模了。", pinyin: "Hǎo le, kěyǐ shìmú le.", vi: "Xong rồi, có thể thử khuôn rồi.", trap: "可以 = có thể (đủ điều kiện); 了 cuối câu báo thay đổi trạng thái. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-5-3-3-4-2-5" },
          ],
        },
    ],
  },
  "c-hue": {
    npc: "c-hue",
    phrases: [
      { id: "ep_p08", zh: "料不够了，快加料！", pinyin: "Liào bú gòu le, kuài jiāliào!", vi: "Hết liệu rồi, mau châm liệu!", trap: "不够 đọc bú gòu (不 đổi thanh 2 trước thanh 4); 快 + động từ = mau…!", tone: "4-2-4-5-4-1-4" },
      { id: "ep_p09", zh: "料斗里还有多少料？", pinyin: "Liàodǒu lǐ hái yǒu duōshao liào?", vi: "Trong phễu còn bao nhiêu liệu?", trap: "里 đặt sau danh từ chỉ nơi chốn: 料斗里 = trong phễu; 还有 = vẫn còn. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-3-2-3-1-5-4" },
      { id: "ep_p10", zh: "先看看料有没有受潮。", pinyin: "Xiān kànkan liào yǒu méiyǒu shòucháo.", vi: "Xem thử liệu có bị ẩm không.", trap: "看看 lặp động từ = xem thử, chữ 看 thứ hai đọc nhẹ; 有没有 + động từ = có … không.", tone: "1-4-5-4-3-2-3-4-2" },
    ],
    conversations: [
        {
          id: "ep_c05", topic: "thieu-lieu",
          zh: "缺料", pinyin: "quēliào", vi: "Thiếu liệu",
          trap: "Thiếu liệu: kiểm phễu, kiểm độ ẩm, sấy liệu và đưa hàng thiếu nhựa vào rổ hàng lỗi.", tone: "1-4",
          lines: [
            { id: "ep_c05_l01", who: "npc", zh: "机台报警了，是不是缺料？", pinyin: "Jītái bàojǐng le, shì bu shì quēliào?", vi: "{name}, máy báo động rồi, có phải thiếu liệu không?", trap: "报警 bàojǐng; 了 báo trạng thái mới: 报警了 = đã báo động.", tone: "1-2-4-3-5-4-5-4-1-4" },
            { id: "ep_c05_l02", who: "player", zh: "料斗空了，我马上加料。", pinyin: "Liàodǒu kōng le, wǒ mǎshàng jiāliào.", vi: "Phễu hết liệu rồi, tôi châm liệu ngay.", trap: "空 kōng thanh 1 = rỗng (khác 空 kòng = rảnh); 马上 đứng trước động từ. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-3-1-5-3-3-4-1-4" },
            { id: "ep_c05_l03", who: "npc", zh: "先看一下，料有没有受潮，受潮的料不能用。", pinyin: "Xiān kàn yíxià, liào yǒu méiyǒu shòucháo, shòucháo de liào bù néng yòng.", vi: "Xem trước liệu có bị ẩm không, liệu ẩm thì không dùng được.", trap: "不能 đọc bù néng (不 giữ thanh 4 trước thanh 2); 受潮的料 = liệu bị ẩm.", tone: "1-4-2-4-4-3-2-3-4-2-4-2-5-4-4-2-4" },
            { id: "ep_c05_l04", who: "player", zh: "有一点潮，要先烘料吗？", pinyin: "Yǒu yìdiǎn cháo, yào xiān hōngliào ma?", vi: "Hơi ẩm một chút, có cần sấy liệu trước không?", trap: "潮 cháo thanh 2 = ẩm; 有一点 + tính từ = hơi…", tone: "3-4-3-2-4-1-1-4-5" },
            { id: "ep_c05_l05", who: "npc", zh: "要，烘两个小时。", pinyin: "Yào, hōng liǎng gè xiǎoshí.", vi: "Cần, sấy hai tiếng.", trap: "两个小时: giữa số và 小时 cần lượng từ 个; dùng 两, không dùng 二.", tone: "4-1-3-4-3-2" },
            { id: "ep_c05_l06", who: "player", zh: "这一模缺胶，要扔掉吗？", pinyin: "Zhè yì mú quējiāo, yào rēngdiào ma?", vi: "Mẻ này thiếu nhựa, có phải bỏ đi không?", trap: "扔掉: 掉 sau động từ báo việc vứt bỏ xong; 缺胶 = thiếu nhựa.", tone: "4-4-2-1-1-4-1-4-5" },
            { id: "ep_c05_l07", who: "npc", zh: "不要扔，放进不良品筐，等品检来看。", pinyin: "Bú yào rēng, fàngjìn bùliángpǐn kuāng, děng pǐnjiǎn lái kàn.", vi: "Đừng bỏ, bỏ vào rổ hàng lỗi, đợi QC đến xem.", trap: "放进 = bỏ vào (进 báo hướng vào); 等…来看 = đợi … đến xem. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "2-4-1-4-4-4-2-3-1-3-3-3-2-4" },
            { id: "ep_c05_l08", who: "player", zh: "明白了，我现在去拿料。", pinyin: "Míngbai le, wǒ xiànzài qù ná liào.", vi: "Hiểu rồi, tôi đi lấy liệu bây giờ.", trap: "去 + động từ = đi làm gì (去拿料); 拿 ná thanh 2 (lấy).", tone: "2-5-5-3-4-4-4-2-4" },
          ],
        },
    ],
  },
  "a-phuong": {
    npc: "a-phuong",
    phrases: [
      { id: "ep_p11", zh: "锁紧螺丝，别松。", pinyin: "Suǒjǐn luósī, bié sōng.", vi: "Siết chặt ốc, đừng để lỏng.", trap: "别 + động từ = đừng…; 'bié' thanh 2; 松 sōng thanh 1 (lỏng). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-2-1-2-1" },
      { id: "ep_p12", zh: "吊车来了，注意安全！", pinyin: "Diàochē lái le, zhùyì ānquán!", vi: "Cầu trục tới rồi, chú ý an toàn!", trap: "了 sau động từ báo việc vừa xảy ra; 注意 hai thanh 4 liên tiếp.", tone: "4-1-2-5-4-4-1-2" },
    ],
    conversations: [
    ],
  },
  "c-lan": {
    npc: "c-lan",
    phrases: [
      { id: "ep_p13", zh: "下一单要换成红色。", pinyin: "Xià yì dān yào huànchéng hóngsè.", vi: "Đơn tiếp theo phải đổi sang màu đỏ.", trap: "换成 = đổi thành; 一单 đọc yì dān: 一 đổi thanh 4 trước thanh 1.", tone: "4-4-1-4-4-2-2-4" },
      { id: "ep_p14", zh: "换色要先洗机。", pinyin: "Huànsè yào xiān xǐjī.", vi: "Đổi màu phải xả máy trước.", trap: "先 đứng trước động từ chính (先洗机); xǐ thanh 3 khác xī (hút).", tone: "4-4-4-1-3-1" },
    ],
    conversations: [
        {
          id: "ep_c06", topic: "doi-mau",
          zh: "换色", pinyin: "huànsè", vi: "Đổi màu",
          trap: "Đổi màu: đổi từ màu sáng sang tối dễ, từ tối sang sáng phải xả máy kỹ hơn.", tone: "4-4",
          lines: [
            { id: "ep_c06_l01", who: "npc", zh: "下一单要把白色换成黑色。", pinyin: "Xià yì dān yào bǎ báisè huànchéng hēisè.", vi: "{name}, đơn kế tiếp phải đổi từ màu trắng sang màu đen.", trap: "把 + A + 换成 + B; 一单 đọc yì dān; 白 bái thanh 2, 黑 hēi thanh 1.", tone: "4-4-1-4-3-2-4-4-2-1-4" },
            { id: "ep_c06_l02", who: "player", zh: "要洗机吗？", pinyin: "Yào xǐjī ma?", vi: "Có phải xả máy không?", trap: "洗 xǐ thanh 3 (rửa, xả); đừng nhầm 吸 xī (hút).", tone: "4-3-1-5" },
            { id: "ep_c06_l03", who: "npc", zh: "要。白换黑比较容易，黑换白就很麻烦。", pinyin: "Yào. Bái huàn hēi bǐjiào róngyì, hēi huàn bái jiù hěn máfan.", vi: "Cần. Trắng đổi sang đen khá dễ, đen đổi sang trắng thì rất phiền.", trap: "A换B = đổi A sang B; 比较 + tính từ = khá…; 麻烦 máfan, chữ fan đọc nhẹ.", tone: "4-2-4-1-3-4-2-4-1-4-2-4-3-2-5" },
            { id: "ep_c06_l04", who: "player", zh: "洗机料在哪里？", pinyin: "Xǐjīliào zài nǎlǐ?", vi: "Liệu xả máy ở đâu?", trap: "洗机料 = liệu dùng để xả máy; 哪里 nǎlǐ = ở đâu. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-1-4-4-3-3" },
            { id: "ep_c06_l05", who: "npc", zh: "在料仓旁边的蓝色桶里。", pinyin: "Zài liàocāng pángbiān de lánsè tǒng lǐ.", vi: "Trong thùng màu xanh dương cạnh kho liệu.", trap: "在…里 = ở trong…; 的 nối định ngữ: 料仓旁边的蓝色桶; 桶 tǒng thanh 3. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-4-1-2-1-5-2-4-3-3" },
            { id: "ep_c06_l06", who: "player", zh: "放多少色母？", pinyin: "Fàng duōshao sèmǔ?", vi: "Bỏ bao nhiêu hạt màu?", trap: "多少 + danh từ hỏi số lượng; 色母 sèmǔ = hạt màu (masterbatch).", tone: "4-1-5-4-3" },
            { id: "ep_c06_l07", who: "npc", zh: "按配比，百分之三，不要放多。", pinyin: "Àn pèibǐ, bǎi fēn zhī sān, bú yào fàng duō.", vi: "Theo tỷ lệ pha, 3%, đừng bỏ nhiều.", trap: "百分之三 = 3%; 按 àn + danh từ = theo…; 不要 đọc bú yào.", tone: "5-4-3-3-1-1-1-2-4-4-1" },
            { id: "ep_c06_l08", who: "player", zh: "颜色跟样板一样了！", pinyin: "Yánsè gēn yàngbǎn yíyàng le!", vi: "Màu giống mẫu rồi!", trap: "跟…一样 = giống…; 一样 đọc yíyàng (一 đổi thanh 2 trước thanh 4).", tone: "2-4-1-4-3-2-4-5" },
          ],
        },
    ],
  },
  "a-uy": {
    npc: "a-uy",
    phrases: [
      { id: "ep_p15", zh: "开机前要检查安全门。", pinyin: "Kāijī qián yào jiǎnchá ānquánmén.", vi: "Trước khi mở máy phải kiểm tra cửa an toàn.", trap: "前 đặt sau mệnh đề: 开机前 = trước khi mở máy; không thêm 'khi' như tiếng Việt.", tone: "1-1-2-4-3-2-1-2-2" },
      { id: "ep_p16", zh: "有问题马上按急停。", pinyin: "Yǒu wèntí mǎshàng àn jítíng.", vi: "Có sự cố thì nhấn dừng khẩn ngay.", trap: "马上 'ngay lập tức' đứng trước động từ; 按 àn = nhấn.", tone: "3-4-2-3-4-4-2-2" },
    ],
    conversations: [
    ],
  },
  "a-dong": {
    npc: "a-dong",
    phrases: [
      { id: "ep_p17", zh: "注射压力是不是太大了？", pinyin: "Zhùshè yālì shì bu shì tài dà le?", vi: "Áp lực phun có phải lớn quá không?", trap: "是不是 = có phải…không; hai chữ giữa đọc nhẹ (shì bu shì).", tone: "4-4-1-4-4-5-4-4-4-5" },
      { id: "ep_p18", zh: "产品冷却后会收缩。", pinyin: "Chǎnpǐn lěngquè hòu huì shōusuō.", vi: "Sản phẩm nguội rồi sẽ co lại.", trap: "后 hòu sau mệnh đề: 'sau khi nguội'; 会 = sẽ (khả năng xảy ra). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-3-4-4-4-1-1" },
    ],
    conversations: [
        {
          id: "ep_c04", topic: "co-ngot",
          zh: "缩水", pinyin: "suōshuǐ", vi: "Co ngót, vết lõm",
          trap: "Cách khắc phục co ngót: tăng thời gian giữ áp rồi tăng thời gian làm nguội.", tone: "1-3",
          lines: [
            { id: "ep_c04_l01", who: "npc", zh: "这个产品中间凹下去了，这是缩水。", pinyin: "Zhège chǎnpǐn zhōngjiān āo xiàqù le, zhè shì suōshuǐ.", vi: "{name}, sản phẩm này giữa bị lõm xuống, đây là co ngót (vết lõm).", trap: "凹 āo thanh 1 (lõm), đối nghĩa 凸 tū (lồi); 下去 = đi xuống. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-5-3-3-1-1-1-4-4-5-4-4-1-3" },
            { id: "ep_c04_l02", who: "player", zh: "为什么会缩水？", pinyin: "Wèishénme huì suōshuǐ?", vi: "Vì sao lại bị lõm?", trap: "为什么 đứng trước động từ; 会 = có khả năng xảy ra; 什 đọc shén thanh 2.", tone: "4-2-5-4-1-3" },
            { id: "ep_c04_l03", who: "npc", zh: "塑料冷却的时候会收缩，保压不够就会这样。", pinyin: "Sùliào lěngquè de shíhou huì shōusuō, bǎoyā bú gòu jiù huì zhèyàng.", vi: "Nhựa khi nguội sẽ co lại, giữ áp không đủ thì sẽ như vậy.", trap: "…的时候 = khi…; 就 jiù nối điều kiện với kết quả; 时候 chữ hou đọc nhẹ.", tone: "4-4-3-4-5-2-5-4-1-1-3-1-2-4-4-4-4-4" },
            { id: "ep_c04_l04", who: "player", zh: "那保压时间要加多少？", pinyin: "Nà bǎoyā shíjiān yào jiā duōshao?", vi: "Vậy thời gian giữ áp phải thêm bao nhiêu?", trap: "那 nà = vậy thì (thanh 4); đừng đọc 'na' ngang.", tone: "4-3-1-2-1-4-1-1-5" },
            { id: "ep_c04_l05", who: "npc", zh: "先加两秒，再看尺寸。", pinyin: "Xiān jiā liǎng miǎo, zài kàn chǐcun.", vi: "Thêm hai giây trước, rồi xem kích thước.", trap: "Dùng 两 trước lượng từ (两秒); 先…再… = trước…rồi… Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-1-3-3-4-4-3-5" },
            { id: "ep_c04_l06", who: "player", zh: "尺寸合格了，可是还有一点凹。", pinyin: "Chǐcun hégé le, kěshì hái yǒu yìdiǎn āo.", vi: "Kích thước đạt rồi nhưng vẫn còn hơi lõm.", trap: "可是 = nhưng; 还有 = vẫn còn; 一点 đọc yìdiǎn.", tone: "3-5-2-2-5-3-4-2-3-4-3-1" },
            { id: "ep_c04_l07", who: "npc", zh: "那就把冷却时间也加长。", pinyin: "Nà jiù bǎ lěngquè shíjiān yě jiācháng.", vi: "Vậy thì kéo dài cả thời gian làm nguội.", trap: "那就 = vậy thì; câu 把: 把 + cụm danh từ + động từ (加长); 长 ở đây đọc cháng (dài). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-4-3-3-4-2-1-3-1-2" },
            { id: "ep_c04_l08", who: "player", zh: "好，我加到二十秒。", pinyin: "Hǎo, wǒ jiā dào èrshí miǎo.", vi: "Được, tôi thêm lên 20 giây.", trap: "加到 + mức đạt tới; 二十 èrshí; 秒 miǎo thanh 3.", tone: "3-3-1-4-4-2-3" },
          ],
        },
    ],
  },
  "a-khai": {
    npc: "a-khai",
    phrases: [
      { id: "ep_p19", zh: "料温多少度？", pinyin: "Liàowēn duōshao dù?", vi: "Nhiệt độ liệu bao nhiêu độ?", trap: "Hỏi số lượng dùng 多少; chữ 少 đọc nhẹ; không có 'là' như tiếng Việt.", tone: "4-1-1-5-4" },
      { id: "ep_p20", zh: "温度太高了，要调低一点。", pinyin: "Wēndù tài gāo le, yào tiáo dī yìdiǎn.", vi: "Nhiệt độ cao quá, phải chỉnh thấp xuống một chút.", trap: "太…了 = quá…; 一点 đọc yìdiǎn (一 đổi thanh 4 trước thanh 3) đứng sau động từ/tính từ.", tone: "1-4-4-1-5-4-2-1-4-3" },
    ],
    conversations: [
        {
          id: "ep_c02", topic: "nhiet-do",
          zh: "温度", pinyin: "wēndù", vi: "Nhiệt độ",
          trap: "Phân biệt 料温 (nhiệt độ liệu) và 模温 (nhiệt độ khuôn) khi báo số.", tone: "1-4",
          lines: [
            { id: "ep_c02_l01", who: "npc", zh: "你看一下，料温现在是多少？", pinyin: "Nǐ kàn yíxià, liàowēn xiànzài shì duōshao?", vi: "{name}, xem thử nhiệt độ liệu hiện giờ bao nhiêu?", trap: "一下 đọc yíxià: 一 đổi thanh 2 trước thanh 4; 看一下 = xem thử.", tone: "3-4-2-4-4-1-4-4-4-1-5" },
            { id: "ep_c02_l02", who: "player", zh: "二百三十度，比标准高十度。", pinyin: "Èr bǎi sānshí dù, bǐ biāozhǔn gāo shí dù.", vi: "230 độ, cao hơn tiêu chuẩn 10 độ.", trap: "Cấu trúc 比 + so sánh + tính từ + mức chênh: 比标准高十度.", tone: "5-3-1-2-4-3-1-3-1-2-4" },
            { id: "ep_c02_l03", who: "npc", zh: "太高了，塑料会烧焦。快调低。", pinyin: "Tài gāo le, sùliào huì shāojiāo. Kuài tiáo dī.", vi: "Cao quá, nhựa sẽ cháy. Mau chỉnh thấp xuống.", trap: "快 + động từ = mau…; 调低 = chỉnh xuống thấp (tiáo, thanh 2).", tone: "4-1-5-4-4-4-1-1-4-2-1" },
            { id: "ep_c02_l04", who: "player", zh: "调到多少度？", pinyin: "Tiáo dào duōshao dù?", vi: "Chỉnh xuống bao nhiêu độ?", trap: "到 chỉ mức đạt tới: 调到…度; 多少 hỏi số lượng.", tone: "2-4-1-5-4" },
            { id: "ep_c02_l05", who: "npc", zh: "调到二百二十度，模温保持六十度。", pinyin: "Tiáo dào èr bǎi èrshí dù, múwēn bǎochí liùshí dù.", vi: "Chỉnh xuống 220 độ, nhiệt độ khuôn giữ 60 độ.", trap: "Hàng trăm dùng 二 (二百), không dùng 两; 二十 èrshí = 20.", tone: "2-4-4-3-4-2-4-2-1-3-2-4-2-4" },
            { id: "ep_c02_l06", who: "player", zh: "要等多久才稳定？", pinyin: "Yào děng duō jiǔ cái wěndìng?", vi: "Phải đợi bao lâu mới ổn định?", trap: "多久 = bao lâu; 才 cái = 'mới' (phải đợi lâu mới…); 稳定 thanh 3-4.", tone: "4-3-1-3-2-3-4" },
            { id: "ep_c02_l07", who: "npc", zh: "大概十分钟，不要急。", pinyin: "Dàgài shí fēnzhōng, bú yào jí.", vi: "Khoảng mười phút, đừng vội.", trap: "不要 đọc bú yào (不 đổi thanh 2 trước thanh 4); 大概 = khoảng.", tone: "4-4-2-1-1-2-4-2" },
            { id: "ep_c02_l08", who: "player", zh: "明白，我十分钟后再看温度。", pinyin: "Míngbai, wǒ shí fēnzhōng hòu zài kàn wēndù.", vi: "Hiểu rồi, mười phút sau tôi xem lại nhiệt độ.", trap: "明白 míngbai, chữ 白 đọc nhẹ; thời gian + 后 = sau…: 十分钟后.", tone: "2-5-3-2-1-1-4-4-4-1-4" },
          ],
        },
    ],
  },
  "a-hung": {
    npc: "a-hung",
    phrases: [
      { id: "ep_p21", zh: "这个产品有披锋。", pinyin: "Zhège chǎnpǐn yǒu pīfēng.", vi: "Sản phẩm này bị ba via.", trap: "这个 đọc zhège (个 đọc nhẹ); 披锋 là tiếng xưởng, văn viết là 飞边. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-5-3-3-3-1-1" },
      { id: "ep_p22", zh: "锁模力不够，所以才会飞边。", pinyin: "Suǒmúlì bú gòu, suǒyǐ cái huì fēibiān.", vi: "Lực khóa khuôn chưa đủ nên mới bị ba via.", trap: "Lược 因为 vẫn đúng; 才 cái = 'mới', nhấn mạnh nguyên nhân. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-2-4-2-4-3-3-2-4-1-1" },
      { id: "ep_p23", zh: "用刀把毛边修掉。", pinyin: "Yòng dāo bǎ máobiān xiūdiào.", vi: "Dùng dao cắt bỏ ba via.", trap: "用 + dụng cụ + động từ: 用刀修; 掉 sau động từ = bỏ đi, cấu trúc 把…修掉.", tone: "4-1-3-2-1-1-4" },
    ],
    conversations: [
        {
          id: "ep_c03", topic: "ba-via",
          zh: "披锋", pinyin: "pīfēng", vi: "Ba via",
          trap: "Ba nguyên nhân ba via hay gặp: lực khóa khuôn thấp, mặt phân khuôn bẩn, áp phun quá lớn.", tone: "1-1",
          lines: [
            { id: "ep_c03_l01", who: "npc", zh: "你看，这里有披锋，一摸就割手。", pinyin: "Nǐ kàn, zhèlǐ yǒu pīfēng, yì mō jiù gē shǒu.", vi: "{name}, xem này, chỗ này có ba via, vừa sờ là cắt tay.", trap: "一…就… = vừa…là…; 一摸 đọc yì mō (一 đổi thanh 4 trước thanh 1). Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-4-4-3-3-1-1-4-1-4-1-3" },
            { id: "ep_c03_l02", who: "player", zh: "是不是锁模力不够？", pinyin: "Shì bu shì suǒmúlì bú gòu?", vi: "Có phải lực khóa khuôn chưa đủ không?", trap: "是不是 dùng để đoán và xác nhận; 锁模力 = lực khóa khuôn; 不够 đọc bú gòu.", tone: "4-5-4-3-2-4-2-4" },
            { id: "ep_c03_l03", who: "npc", zh: "有可能，也可能是模具分型面脏了。", pinyin: "Yǒu kěnéng, yě kěnéng shì mújù fēnxíngmiàn zāng le.", vi: "Có thể, cũng có thể mặt phân khuôn bị bẩn.", trap: "脏 zāng thanh 1 (bẩn); 也可能 = cũng có thể; 分型面 = mặt phân khuôn. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-2-3-3-2-4-2-4-1-2-4-1-5" },
            { id: "ep_c03_l04", who: "player", zh: "要不要先清模？", pinyin: "Yào bu yào xiān qīngmú?", vi: "Có cần vệ sinh khuôn trước không?", trap: "Hỏi lựa chọn bằng 要不要; 清模 qīngmú = vệ sinh khuôn.", tone: "4-5-4-1-1-2" },
            { id: "ep_c03_l05", who: "npc", zh: "要。清完模，再把锁模力加大一点。", pinyin: "Yào. Qīng wán mú, zài bǎ suǒmúlì jiādà yìdiǎn.", vi: "Cần. Vệ sinh khuôn xong thì tăng lực khóa khuôn lên một chút.", trap: "完 sau động từ = làm xong (清完); 一点 đọc yìdiǎn; 加大 = tăng lên. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-1-2-2-4-3-3-2-4-1-4-4-3" },
            { id: "ep_c03_l06", who: "player", zh: "注射压力也要调小吗？", pinyin: "Zhùshè yālì yě yào tiáo xiǎo ma?", vi: "Áp lực phun cũng phải giảm không?", trap: "也 yě = cũng, đặt trước 要; 调小 = chỉnh nhỏ lại.", tone: "4-4-1-4-3-4-2-3-5" },
            { id: "ep_c03_l07", who: "npc", zh: "对，调小一点，再试一模。", pinyin: "Duì, tiáo xiǎo yìdiǎn, zài shì yì mú.", vi: "Đúng, giảm xuống một chút, rồi thử thêm một mẻ.", trap: "一模 đọc yì mú (一 đổi thanh 4 trước thanh 2); 模 ở đây là lượng từ 'mẻ ép'.", tone: "4-2-3-4-3-4-4-4-2" },
            { id: "ep_c03_l08", who: "player", zh: "这一模没有披锋了！", pinyin: "Zhè yì mú méiyǒu pīfēng le!", vi: "Mẻ này hết ba via rồi!", trap: "没有 + danh từ + 了 = không còn…; 了 báo trạng thái mới.", tone: "4-4-2-2-3-1-1-5" },
          ],
        },
    ],
  },
  "a-beo": {
    npc: "a-beo",
    phrases: [
      { id: "ep_p24", zh: "保压时间再加两秒。", pinyin: "Bǎoyā shíjiān zài jiā liǎng miǎo.", vi: "Thời gian giữ áp thêm hai giây nữa.", trap: "Số 2 trước lượng từ dùng 两 (liǎng), không dùng 二: 两秒. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-1-2-1-4-1-3-3" },
      { id: "ep_p25", zh: "尺寸缩小了零点二毫米。", pinyin: "Chǐcun suōxiǎo le líng diǎn èr háomǐ.", vi: "Kích thước nhỏ đi 0,2 mm.", trap: "Số thập phân đọc 零点二: 点 diǎn là dấu phẩy, 0 đọc líng.", tone: "3-5-1-3-5-2-3-4-2-3" },
      { id: "ep_p26", zh: "这个尺寸超出公差了。", pinyin: "Zhège chǐcun chāochū gōngchā le.", vi: "Kích thước này vượt dung sai rồi.", trap: "超出 hai thanh 1 liền nhau; 公差 gōngchā ≠ gōngchāi (đi công tác).", tone: "4-5-3-5-1-1-1-1-5" },
    ],
    conversations: [
    ],
  },
  "c-ha": {
    npc: "c-ha",
    phrases: [
      { id: "ep_p27", zh: "色粉放多了，颜色太深。", pinyin: "Sèfěn fàng duō le, yánsè tài shēn.", vi: "Bột màu bỏ nhiều quá, màu đậm quá.", trap: "động từ + 多了 = lỡ nhiều quá; 深 shēn thanh 1 (đậm).", tone: "4-3-4-1-5-2-4-4-1" },
      { id: "ep_p28", zh: "跟样板比，有色差。", pinyin: "Gēn yàngbǎn bǐ, yǒu sèchā.", vi: "So với mẫu thì bị lệch màu.", trap: "跟…比 = so với…; 样板 là mẫu chuẩn để đối chiếu. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "1-4-3-3-3-4-1" },
    ],
    conversations: [
    ],
  },
  "c-hien": {
    npc: "c-hien",
    phrases: [
      { id: "ep_p29", zh: "每小时抽检五个。", pinyin: "Měi xiǎoshí chōujiǎn wǔ gè.", vi: "Mỗi giờ lấy kiểm năm cái.", trap: "Số + lượng từ 个 gè (五个); 每 + đơn vị thời gian = mỗi… Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "3-3-2-1-3-3-4" },
      { id: "ep_p30", zh: "有黑点，要清机。", pinyin: "Yǒu hēidiǎn, yào qīngjī.", vi: "Có đốm đen, phải vệ sinh máy.", trap: "清机 là làm sạch máy, khác 洗机 (xả để đổi màu).", tone: "3-1-3-4-1-1" },
    ],
    conversations: [
    ],
  },
  "a-thai": {
    npc: "a-thai",
    phrases: [
      { id: "ep_p31", zh: "模温不够，产品会有缩水。", pinyin: "Mówēn bú gòu, chǎnpǐn huì yǒu suōshuǐ.", vi: "Nhiệt độ khuôn chưa đủ, sản phẩm sẽ bị lõm.", trap: "不够 đọc bú gòu; 会 diễn tả điều sẽ xảy ra. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "2-1-2-4-3-3-4-3-1-3" },
      { id: "ep_p32", zh: "喷嘴温度正常吗？", pinyin: "Pēnzuǐ wēndù zhèngcháng ma?", vi: "Nhiệt độ đầu phun bình thường không?", trap: "Thêm 吗 cuối câu để hỏi có/không; 正常 thanh 4-2.", tone: "1-3-1-4-4-2-5" },
      { id: "ep_p33", zh: "小心烫手！", pinyin: "Xiǎoxīn tàng shǒu!", vi: "Cẩn thận nóng tay!", trap: "烫 tàng thanh 4 (nóng bỏng); đừng nhầm với 汤 tāng (canh).", tone: "3-1-4-3" },
      { id: "ep_p34", zh: "这一模缺胶，产品没打满。", pinyin: "Zhè yì mú quējiāo, chǎnpǐn méi dǎmǎn.", vi: "Mẻ này thiếu nhựa, sản phẩm không đầy.", trap: "没 phủ định việc chưa xảy ra (没打满); 一模 đọc yì mú vì 一 đổi thanh 4 trước thanh 2. Hai thanh 3 liền nhau: thanh 3 đứng trước đọc thành thanh 2.", tone: "4-4-2-1-1-3-3-2-3-3" },
    ],
    conversations: [
    ],
  },
};
