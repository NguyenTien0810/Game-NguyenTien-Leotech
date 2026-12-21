// src/data/vocab_lap.js
// Xưởng Lắp Ráp (zone: "lap") — từ vựng.
// Mỗi mục: id (lap_v###), zh, pinyin (tách âm tiết), vi, trap (bẫy dễ nhầm), tone (thanh điệu từng âm tiết, 0 = thanh nhẹ).
// File độc lập: không import file cũ, không sửa manifest_data.js / dataLoader.js.

export const ZONE_LAP = "lap";

export const VOCAB_LAP = [
  {
    "id": "lap_v001",
    "zone": "lap",
    "zh": "装配",
    "pinyin": "zhuāng pèi",
    "vi": "lắp ráp, lắp ghép",
    "trap": "装 đọc zhuāng (âm 'trang'), đừng nhầm với 壮 zhuàng; 配 pèi thanh 4.",
    "tone": "1-4"
  },
  {
    "id": "lap_v002",
    "zone": "lap",
    "zh": "组装",
    "pinyin": "zǔ zhuāng",
    "vi": "lắp ráp từ các bộ phận rời",
    "trap": "组 zǔ thanh 3 (hay đọc nhầm thành zū); khác 装配 ở chỗ nhấn vào việc ghép từ nhiều bộ phận.",
    "tone": "3-1"
  },
  {
    "id": "lap_v003",
    "zone": "lap",
    "zh": "安装",
    "pinyin": "ān zhuāng",
    "vi": "lắp đặt, cài đặt",
    "trap": "安 ān thanh 1; dễ nhầm với 按 àn (ấn) vì cùng âm gần giống.",
    "tone": "1-1"
  },
  {
    "id": "lap_v004",
    "zone": "lap",
    "zh": "拆卸",
    "pinyin": "chāi xiè",
    "vi": "tháo dỡ, tháo rời",
    "trap": "拆 chāi thanh 1, không đọc 'sai'; 卸 xiè thanh 4 như 'tá' trong 'tá hỏa' nhưng đọc xiè.",
    "tone": "1-4"
  },
  {
    "id": "lap_v005",
    "zone": "lap",
    "zh": "零件",
    "pinyin": "líng jiàn",
    "vi": "linh kiện, chi tiết máy",
    "trap": "件 jiàn là lượng từ cho đồ vật/chi tiết; 零 líng thanh 2 (không phải thanh 1).",
    "tone": "2-4"
  },
  {
    "id": "lap_v006",
    "zone": "lap",
    "zh": "配件",
    "pinyin": "pèi jiàn",
    "vi": "phụ kiện",
    "trap": "配 pèi thanh 4; đừng lẫn với 零件 (linh kiện bên trong) — 配件 là phụ kiện đi kèm.",
    "tone": "4-4"
  },
  {
    "id": "lap_v007",
    "zone": "lap",
    "zh": "关节",
    "pinyin": "guān jié",
    "vi": "khớp, khớp nối",
    "trap": "节 jié thanh 2; trong 关节 không đọc jiē như 节日 jiérì (vẫn thanh 2, đừng đọc thanh 1).",
    "tone": "1-2"
  },
  {
    "id": "lap_v008",
    "zone": "lap",
    "zh": "机器人",
    "pinyin": "jī qì rén",
    "vi": "robot, người máy",
    "trap": "机 jī thanh 1, 器 qì thanh 4; nhớ 3 thanh liền nhau 1-4-2.",
    "tone": "1-4-2"
  },
  {
    "id": "lap_v009",
    "zone": "lap",
    "zh": "模型",
    "pinyin": "mó xíng",
    "vi": "mô hình",
    "trap": "型 xíng thanh 2; 模 ở đây đọc mó (mô hình), không đọc mú.",
    "tone": "2-2"
  },
  {
    "id": "lap_v010",
    "zone": "lap",
    "zh": "螺丝",
    "pinyin": "luó sī",
    "vi": "ốc vít",
    "trap": "螺 luó thanh 2; 丝 sī thanh 1 không phải 'ti'.",
    "tone": "2-1"
  },
  {
    "id": "lap_v011",
    "zone": "lap",
    "zh": "螺母",
    "pinyin": "luó mǔ",
    "vi": "đai ốc",
    "trap": "母 mǔ thanh 3; luó mǔ là 2-3 nên mǔ đọc thấp xuống rồi lên.",
    "tone": "2-3"
  },
  {
    "id": "lap_v012",
    "zone": "lap",
    "zh": "螺丝刀",
    "pinyin": "luó sī dāo",
    "vi": "tua vít",
    "trap": "Ba âm tiết 2-1-1; dễ nhầm với 改锥 gǎizhuī (cách nói khác ở miền Bắc).",
    "tone": "2-1-1"
  },
  {
    "id": "lap_v013",
    "zone": "lap",
    "zh": "扳手",
    "pinyin": "bān shou",
    "vi": "cờ lê",
    "trap": "手 đọc nhẹ (shou) khi đi sau 扳; đừng đọc shǒu rõ thanh 3.",
    "tone": "1-0"
  },
  {
    "id": "lap_v014",
    "zone": "lap",
    "zh": "钳子",
    "pinyin": "qián zi",
    "vi": "kìm",
    "trap": "子 là hậu tố thanh nhẹ; 钳 qián thanh 2 khác 前 qián chỉ cùng âm khác chữ.",
    "tone": "2-0"
  },
  {
    "id": "lap_v015",
    "zone": "lap",
    "zh": "垫圈",
    "pinyin": "diàn quān",
    "vi": "long đền, vòng đệm",
    "trap": "垫 diàn thanh 4; 圈 quān thanh 1 (không đọc juàn như 'chuồng').",
    "tone": "4-1"
  },
  {
    "id": "lap_v016",
    "zone": "lap",
    "zh": "轴",
    "pinyin": "zhóu",
    "vi": "trục",
    "trap": "Âm zhóu (chữ 'trục'), thanh 2; đừng đọc zhòu.",
    "tone": "2"
  },
  {
    "id": "lap_v017",
    "zone": "lap",
    "zh": "轴承",
    "pinyin": "zhóu chéng",
    "vi": "vòng bi, ổ trục",
    "trap": "承 chéng thanh 2; 轴承 khác 承重 chéngzhòng (chịu tải) dù cùng chữ 承.",
    "tone": "2-2"
  },
  {
    "id": "lap_v018",
    "zone": "lap",
    "zh": "齿轮",
    "pinyin": "chǐ lún",
    "vi": "bánh răng",
    "trap": "齿 chǐ thanh 3 (răng); 轮 lún thanh 2; hai âm 3-2.",
    "tone": "3-2"
  },
  {
    "id": "lap_v019",
    "zone": "lap",
    "zh": "弹簧",
    "pinyin": "tán huáng",
    "vi": "lò xo",
    "trap": "弹 ở đây đọc tán (đàn hồi), không đọc dàn như 子弹 zǐdàn.",
    "tone": "2-2"
  },
  {
    "id": "lap_v020",
    "zone": "lap",
    "zh": "卡住",
    "pinyin": "qiǎ zhù",
    "vi": "bị kẹt, mắc kẹt",
    "trap": "卡 trong 卡住 đọc qiǎ (kẹt), còn 卡片 là kǎpiàn; hai cách đọc khác nhau.",
    "tone": "3-4"
  },
  {
    "id": "lap_v021",
    "zone": "lap",
    "zh": "卡槽",
    "pinyin": "qiǎ cáo",
    "vi": "khe cài, rãnh khớp",
    "trap": "卡 đọc qiǎ trong nghĩa 'kẹp/khớp'; 槽 cáo thanh 2.",
    "tone": "3-2"
  },
  {
    "id": "lap_v022",
    "zone": "lap",
    "zh": "卡扣",
    "pinyin": "kǎ kòu",
    "vi": "khóa cài, chốt bấm",
    "trap": "卡 ở đây đọc kǎ (thanh 3); khác với 卡住 qiǎzhù.",
    "tone": "3-4"
  },
  {
    "id": "lap_v023",
    "zone": "lap",
    "zh": "松动",
    "pinyin": "sōng dòng",
    "vi": "lỏng, lung lay",
    "trap": "松 sōng thanh 1; đối lập với 紧 jǐn; dùng 松动 cho bộ phận bị lung lay.",
    "tone": "1-4"
  },
  {
    "id": "lap_v024",
    "zone": "lap",
    "zh": "拧紧",
    "pinyin": "nǐng jǐn",
    "vi": "vặn chặt",
    "trap": "拧 nǐng thanh 3 (không phải 'ninh' thanh 2); hai thanh 3 liền nhau: nǐng → níng khi nói nhanh.",
    "tone": "3-3"
  },
  {
    "id": "lap_v025",
    "zone": "lap",
    "zh": "拧松",
    "pinyin": "nǐng sōng",
    "vi": "vặn lỏng",
    "trap": "拧 nǐng thanh 3; kết quả bổ ngữ 松 chỉ trạng thái lỏng sau khi vặn.",
    "tone": "3-1"
  },
  {
    "id": "lap_v026",
    "zone": "lap",
    "zh": "对齐",
    "pinyin": "duì qí",
    "vi": "căn chỉnh, canh thẳng hàng",
    "trap": "齐 qí thanh 2; đừng đọc jì.",
    "tone": "4-2"
  },
  {
    "id": "lap_v027",
    "zone": "lap",
    "zh": "对准",
    "pinyin": "duì zhǔn",
    "vi": "nhắm đúng, căn cho trùng",
    "trap": "准 zhǔn thanh 3; 对准 nhấn vào vị trí trùng khớp, 对齐 nhấn vào thẳng hàng.",
    "tone": "4-3"
  },
  {
    "id": "lap_v028",
    "zone": "lap",
    "zh": "说明书",
    "pinyin": "shuō míng shū",
    "vi": "sách hướng dẫn",
    "trap": "书 shū thanh 1; 说明书 ≠ 说明 (giải thích); dễ viết sai 明 thành 名.",
    "tone": "1-2-1"
  },
  {
    "id": "lap_v029",
    "zone": "lap",
    "zh": "图纸",
    "pinyin": "tú zhǐ",
    "vi": "bản vẽ kỹ thuật",
    "trap": "纸 zhǐ thanh 3; 图 tú thanh 2; đừng đọc 'đồ chỉ' sai thanh.",
    "tone": "2-3"
  },
  {
    "id": "lap_v030",
    "zone": "lap",
    "zh": "缺少",
    "pinyin": "quē shǎo",
    "vi": "thiếu",
    "trap": "缺 quē thanh 1; 少 ở đây đọc shǎo (thiếu), không đọc shào như 少年.",
    "tone": "1-3"
  },
  {
    "id": "lap_v031",
    "zone": "lap",
    "zh": "缺件",
    "pinyin": "quē jiàn",
    "vi": "thiếu chi tiết",
    "trap": "Cách nói tắt ở xưởng; 件 jiàn thanh 4 đi sau 缺 thanh 1.",
    "tone": "1-4"
  },
  {
    "id": "lap_v032",
    "zone": "lap",
    "zh": "多余",
    "pinyin": "duō yú",
    "vi": "thừa, dư",
    "trap": "余 yú thanh 2; đừng nhầm với 鱼 yú (cá) vì khác chữ cùng âm.",
    "tone": "1-2"
  },
  {
    "id": "lap_v033",
    "zone": "lap",
    "zh": "备用",
    "pinyin": "bèi yòng",
    "vi": "dự phòng",
    "trap": "备 bèi thanh 4; hai thanh 4 liên tiếp, đọc dứt khoát không kéo dài.",
    "tone": "4-4"
  },
  {
    "id": "lap_v034",
    "zone": "lap",
    "zh": "仓库",
    "pinyin": "cāng kù",
    "vi": "nhà kho",
    "trap": "仓 cāng thanh 1; 库 kù thanh 4; đừng đọc cáng.",
    "tone": "1-4"
  },
  {
    "id": "lap_v035",
    "zone": "lap",
    "zh": "润滑油",
    "pinyin": "rùn huá yóu",
    "vi": "dầu bôi trơn",
    "trap": "润 rùn thanh 4; 滑 huá thanh 2; 油 yóu thanh 2, không đọc yòu.",
    "tone": "4-2-2"
  },
  {
    "id": "lap_v036",
    "zone": "lap",
    "zh": "涂",
    "pinyin": "tú",
    "vi": "bôi, quét",
    "trap": "涂 tú thanh 2, đừng nhầm với 图 tú (bản vẽ) – cùng âm khác chữ.",
    "tone": "2"
  },
  {
    "id": "lap_v037",
    "zone": "lap",
    "zh": "胶水",
    "pinyin": "jiāo shuǐ",
    "vi": "keo dán",
    "trap": "胶 jiāo thanh 1; 水 shuǐ thanh 3; 胶水 chỉ keo lỏng.",
    "tone": "1-3"
  },
  {
    "id": "lap_v038",
    "zone": "lap",
    "zh": "固定",
    "pinyin": "gù dìng",
    "vi": "cố định",
    "trap": "Hai thanh 4 liền nhau; 固 gù không đọc gǔ.",
    "tone": "4-4"
  },
  {
    "id": "lap_v039",
    "zone": "lap",
    "zh": "测试",
    "pinyin": "cè shì",
    "vi": "kiểm tra, thử nghiệm",
    "trap": "测 cè thanh 4; hay lẫn với 检查 jiǎnchá (kiểm tra bằng mắt/xem xét).",
    "tone": "4-4"
  },
  {
    "id": "lap_v040",
    "zone": "lap",
    "zh": "检查",
    "pinyin": "jiǎn chá",
    "vi": "kiểm tra, xem xét",
    "trap": "检 jiǎn thanh 3; 查 chá thanh 2; đừng đọc jiàn.",
    "tone": "3-2"
  },
  {
    "id": "lap_v041",
    "zone": "lap",
    "zh": "耐久",
    "pinyin": "nài jiǔ",
    "vi": "bền lâu",
    "trap": "耐 nài thanh 4; 久 jiǔ thanh 3; dùng trong 耐久测试 (thử độ bền).",
    "tone": "4-3"
  },
  {
    "id": "lap_v042",
    "zone": "lap",
    "zh": "强度",
    "pinyin": "qiáng dù",
    "vi": "cường độ, độ bền",
    "trap": "强 ở đây đọc qiáng (mạnh); 度 dù thanh 4.",
    "tone": "2-4"
  },
  {
    "id": "lap_v043",
    "zone": "lap",
    "zh": "承重",
    "pinyin": "chéng zhòng",
    "vi": "chịu tải, chịu trọng lượng",
    "trap": "重 ở đây đọc zhòng (nặng), không đọc chóng; 承 chéng thanh 2.",
    "tone": "2-4"
  },
  {
    "id": "lap_v044",
    "zone": "lap",
    "zh": "拉力",
    "pinyin": "lā lì",
    "vi": "lực kéo",
    "trap": "拉 lā thanh 1; 力 lì thanh 4; hay nhầm với 压力 yālì (áp lực).",
    "tone": "1-4"
  },
  {
    "id": "lap_v045",
    "zone": "lap",
    "zh": "扭力",
    "pinyin": "niǔ lì",
    "vi": "mô-men xoắn, lực vặn",
    "trap": "扭 niǔ thanh 3; khác 拧 nǐng (hành động vặn).",
    "tone": "3-4"
  },
  {
    "id": "lap_v046",
    "zone": "lap",
    "zh": "转动",
    "pinyin": "zhuàn dòng",
    "vi": "xoay, quay",
    "trap": "转 trong 转动 đọc zhuàn (quay tròn), khác zhuǎn trong 转弯 (rẽ/chuyển hướng).",
    "tone": "4-4"
  },
  {
    "id": "lap_v047",
    "zone": "lap",
    "zh": "灵活",
    "pinyin": "líng huó",
    "vi": "linh hoạt, trơn tru",
    "trap": "灵 líng thanh 2; 活 huó thanh 2; hai thanh 2 liền nhau.",
    "tone": "2-2"
  },
  {
    "id": "lap_v048",
    "zone": "lap",
    "zh": "顺畅",
    "pinyin": "shùn chàng",
    "vi": "trơn tru, suôn sẻ",
    "trap": "畅 chàng thanh 4; đừng đọc cháng.",
    "tone": "4-4"
  },
  {
    "id": "lap_v049",
    "zone": "lap",
    "zh": "卡顿",
    "pinyin": "kǎ dùn",
    "vi": "giật, khựng",
    "trap": "卡 ở đây đọc kǎ (thanh 3); 顿 dùn thanh 4.",
    "tone": "3-4"
  },
  {
    "id": "lap_v050",
    "zone": "lap",
    "zh": "间隙",
    "pinyin": "jiàn xì",
    "vi": "khe hở",
    "trap": "间 trong 间隙 đọc jiàn (thanh 4), không đọc jiān; 隙 xì thanh 4.",
    "tone": "4-4"
  },
  {
    "id": "lap_v051",
    "zone": "lap",
    "zh": "公差",
    "pinyin": "gōng chā",
    "vi": "dung sai",
    "trap": "差 ở đây đọc chā (sai lệch), không đọc chà/chāi.",
    "tone": "1-1"
  },
  {
    "id": "lap_v052",
    "zone": "lap",
    "zh": "误差",
    "pinyin": "wù chā",
    "vi": "sai số",
    "trap": "误 wù thanh 4; 差 chā thanh 1; khác 公差 (dung sai cho phép).",
    "tone": "4-1"
  },
  {
    "id": "lap_v053",
    "zone": "lap",
    "zh": "毫米",
    "pinyin": "háo mǐ",
    "vi": "milimét",
    "trap": "毫 háo thanh 2; 米 mǐ thanh 3; đơn vị đo nhỏ nhất thường dùng.",
    "tone": "2-3"
  },
  {
    "id": "lap_v054",
    "zone": "lap",
    "zh": "公斤",
    "pinyin": "gōng jīn",
    "vi": "ki-lô-gam, cân",
    "trap": "斤 jīn thanh 1; 1 公斤 = 2 斤 nên đừng quy đổi nhầm.",
    "tone": "1-1"
  },
  {
    "id": "lap_v055",
    "zone": "lap",
    "zh": "角度",
    "pinyin": "jiǎo dù",
    "vi": "góc, góc độ",
    "trap": "角 ở đây đọc jiǎo (góc), không đọc jué (vai trò).",
    "tone": "3-4"
  },
  {
    "id": "lap_v056",
    "zone": "lap",
    "zh": "流水线",
    "pinyin": "liú shuǐ xiàn",
    "vi": "dây chuyền sản xuất",
    "trap": "线 xiàn thanh 4; 流水线 nghĩa là dây chuyền, không phải 'dòng nước'.",
    "tone": "2-3-4"
  },
  {
    "id": "lap_v057",
    "zone": "lap",
    "zh": "工位",
    "pinyin": "gōng wèi",
    "vi": "vị trí làm việc trên dây chuyền",
    "trap": "位 wèi thanh 4; 工位 khác 岗位 gǎngwèi (chức vụ/vị trí công tác).",
    "tone": "1-4"
  },
  {
    "id": "lap_v058",
    "zone": "lap",
    "zh": "工序",
    "pinyin": "gōng xù",
    "vi": "công đoạn",
    "trap": "序 xù thanh 4; đừng đọc xú.",
    "tone": "1-4"
  },
  {
    "id": "lap_v059",
    "zone": "lap",
    "zh": "传递",
    "pinyin": "chuán dì",
    "vi": "chuyền, truyền đi",
    "trap": "传 chuán thanh 2 (chuyền), khác zhuàn trong 传记; 递 dì thanh 4.",
    "tone": "2-4"
  },
  {
    "id": "lap_v060",
    "zone": "lap",
    "zh": "质检",
    "pinyin": "zhì jiǎn",
    "vi": "kiểm tra chất lượng (QC)",
    "trap": "Viết tắt của 质量检查; 质 zhì thanh 4, 检 jiǎn thanh 3.",
    "tone": "4-3"
  },
  {
    "id": "lap_v061",
    "zone": "lap",
    "zh": "质检员",
    "pinyin": "zhì jiǎn yuán",
    "vi": "nhân viên QC",
    "trap": "员 yuán thanh 2; dùng 员 để chỉ người làm nghề.",
    "tone": "4-3-2"
  },
  {
    "id": "lap_v062",
    "zone": "lap",
    "zh": "合格",
    "pinyin": "hé gé",
    "vi": "đạt tiêu chuẩn",
    "trap": "合 hé thanh 2, 格 gé thanh 2; hai thanh 2 liền nhau.",
    "tone": "2-2"
  },
  {
    "id": "lap_v063",
    "zone": "lap",
    "zh": "不合格",
    "pinyin": "bù hé gé",
    "vi": "không đạt",
    "trap": "不 đứng trước thanh 2 vẫn đọc bù (chỉ đổi thành bú khi trước thanh 4).",
    "tone": "4-2-2"
  },
  {
    "id": "lap_v064",
    "zone": "lap",
    "zh": "返工",
    "pinyin": "fǎn gōng",
    "vi": "làm lại, sửa lại",
    "trap": "返 fǎn thanh 3; 返工 là làm lại do lỗi, khác 加工 jiāgōng (gia công).",
    "tone": "3-1"
  },
  {
    "id": "lap_v065",
    "zone": "lap",
    "zh": "报废",
    "pinyin": "bào fèi",
    "vi": "loại bỏ, hủy bỏ",
    "trap": "Hai thanh 4 liền nhau; 废 fèi thanh 4; dùng cho hàng không thể sửa.",
    "tone": "4-4"
  },
  {
    "id": "lap_v066",
    "zone": "lap",
    "zh": "次品",
    "pinyin": "cì pǐn",
    "vi": "hàng lỗi, hàng thứ phẩm",
    "trap": "次 cì thanh 4; 品 pǐn thanh 3; đừng nhầm với 成品 (thành phẩm).",
    "tone": "4-3"
  },
  {
    "id": "lap_v067",
    "zone": "lap",
    "zh": "成品",
    "pinyin": "chéng pǐn",
    "vi": "thành phẩm",
    "trap": "成 chéng thanh 2; đối lập với 半成品.",
    "tone": "2-3"
  },
  {
    "id": "lap_v068",
    "zone": "lap",
    "zh": "半成品",
    "pinyin": "bàn chéng pǐn",
    "vi": "bán thành phẩm",
    "trap": "半 bàn thanh 4; ba âm tiết 4-2-3.",
    "tone": "4-2-3"
  },
  {
    "id": "lap_v069",
    "zone": "lap",
    "zh": "外壳",
    "pinyin": "wài ké",
    "vi": "vỏ ngoài",
    "trap": "壳 trong 外壳 đọc ké (thanh 2); chỉ đọc qiào ở các từ như 地壳 dìqiào.",
    "tone": "4-2"
  },
  {
    "id": "lap_v070",
    "zone": "lap",
    "zh": "底座",
    "pinyin": "dǐ zuò",
    "vi": "đế, chân đế",
    "trap": "底 dǐ thanh 3; 座 zuò thanh 4; hai âm 3-4.",
    "tone": "3-4"
  },
  {
    "id": "lap_v071",
    "zone": "lap",
    "zh": "电池盒",
    "pinyin": "diàn chí hé",
    "vi": "hộp pin",
    "trap": "池 chí thanh 2; 盒 hé thanh 2; dễ viết nhầm 池 thành 地.",
    "tone": "4-2-2"
  },
  {
    "id": "lap_v072",
    "zone": "lap",
    "zh": "电线",
    "pinyin": "diàn xiàn",
    "vi": "dây điện",
    "trap": "Hai thanh 4 liền nhau: diàn xiàn.",
    "tone": "4-4"
  },
  {
    "id": "lap_v073",
    "zone": "lap",
    "zh": "焊接",
    "pinyin": "hàn jiē",
    "vi": "hàn, hàn nối",
    "trap": "焊 hàn thanh 4; 接 jiē thanh 1.",
    "tone": "4-1"
  },
  {
    "id": "lap_v074",
    "zone": "lap",
    "zh": "组长",
    "pinyin": "zǔ zhǎng",
    "vi": "tổ trưởng",
    "trap": "长 ở đây đọc zhǎng (người đứng đầu), không đọc cháng.",
    "tone": "3-3"
  },
  {
    "id": "lap_v075",
    "zone": "lap",
    "zh": "师傅",
    "pinyin": "shī fu",
    "vi": "sư phụ, thợ cả",
    "trap": "傅 ở đây đọc nhẹ fu (không đọc fù thanh 4); thường dùng gọi thợ cả, người dạy nghề.",
    "tone": "1-0"
  },
  {
    "id": "lap_v076",
    "zone": "lap",
    "zh": "手臂",
    "pinyin": "shǒu bì",
    "vi": "cánh tay",
    "trap": "臂 bì thanh 4; 手 shǒu thanh 3; hai âm 3-4.",
    "tone": "3-4"
  },
  {
    "id": "lap_v077",
    "zone": "lap",
    "zh": "磨损",
    "pinyin": "mó sǔn",
    "vi": "mài mòn, hao mòn",
    "trap": "磨 mó thanh 2; 损 sǔn thanh 3; đừng đọc mò.",
    "tone": "2-3"
  },
  {
    "id": "lap_v078",
    "zone": "lap",
    "zh": "变形",
    "pinyin": "biàn xíng",
    "vi": "biến dạng",
    "trap": "变 biàn thanh 4; 形 xíng thanh 2; không đọc xíng thành xìng.",
    "tone": "4-2"
  },
  {
    "id": "lap_v079",
    "zone": "lap",
    "zh": "断裂",
    "pinyin": "duàn liè",
    "vi": "gãy nứt",
    "trap": "断 duàn thanh 4; 裂 liè thanh 4; hai thanh 4 liền nhau.",
    "tone": "4-4"
  },
  {
    "id": "lap_v080",
    "zone": "lap",
    "zh": "裂缝",
    "pinyin": "liè fèng",
    "vi": "vết nứt",
    "trap": "缝 trong 裂缝 đọc fèng (khe nứt), khác féng trong 缝衣服.",
    "tone": "4-4"
  },
  {
    "id": "lap_v081",
    "zone": "lap",
    "zh": "划痕",
    "pinyin": "huà hén",
    "vi": "vết xước",
    "trap": "划 ở đây đọc huà (xước/vạch), khác huá trong 划船.",
    "tone": "4-2"
  },
  {
    "id": "lap_v082",
    "zone": "lap",
    "zh": "安全帽",
    "pinyin": "ān quán mào",
    "vi": "mũ bảo hộ",
    "trap": "全 quán thanh 2; 帽 mào thanh 4; ba âm 1-2-4.",
    "tone": "1-2-4"
  },
  {
    "id": "lap_v083",
    "zone": "lap",
    "zh": "手套",
    "pinyin": "shǒu tào",
    "vi": "găng tay",
    "trap": "套 tào thanh 4; 手套 là găng tay, khác 套装 (bộ đồ).",
    "tone": "3-4"
  },
  {
    "id": "lap_v084",
    "zone": "lap",
    "zh": "记录",
    "pinyin": "jì lù",
    "vi": "ghi chép, ghi lại",
    "trap": "录 lù thanh 4; hai thanh 4 liền nhau; đừng đọc lǜ.",
    "tone": "4-4"
  },
  {
    "id": "lap_v085",
    "zone": "lap",
    "zh": "调整",
    "pinyin": "tiáo zhěng",
    "vi": "điều chỉnh",
    "trap": "调 trong 调整 đọc tiáo (chỉnh), không đọc diào như 调查.",
    "tone": "2-3"
  },
  {
    "id": "lap_v086",
    "zone": "lap",
    "zh": "负责",
    "pinyin": "fù zé",
    "vi": "phụ trách, chịu trách nhiệm",
    "trap": "负 fù thanh 4; 责 zé thanh 2; đừng đọc zhé.",
    "tone": "4-2"
  }
];

export const VOCAB_LAP_COUNT = VOCAB_LAP.length;

export default VOCAB_LAP;
