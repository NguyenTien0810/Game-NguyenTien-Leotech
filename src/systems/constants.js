/**
 * constants.js
 * Toàn bộ hằng số / cấu hình của bộ src/systems/ nằm ở đây.
 * Mỗi factory (createShiftClock, createCombo, ...) nhận `options.config` để ghi đè
 * từng giá trị khi cần (ví dụ khi chạy thử nghiệm), nên không cần sửa file này.
 */

/** Tiền tố mọi key lưu trữ của bộ systems. */
export const STORAGE_NAMESPACE = 'leotech:systems';

/** Phiên bản định dạng bao (envelope) lưu trữ. Khác phiên bản sẽ bị cách ly và dùng lại giá trị mặc định. */
export const STORAGE_VERSION = 1;

/** Tên trạng thái (phần sau STORAGE_NAMESPACE) của từng system. */
export const STORAGE_KEYS = Object.freeze({
  shiftClock: 'shiftClock',
  qcAlert: 'qcAlert',
  combo: 'combo',
  trust: 'trust',
  mistakeLog: 'mistakeLog',
});

/** Đồng hồ ca làm việc. */
export const SHIFT_CONFIG = Object.freeze({
  /** Độ dài một ca: 480 giây. */
  DURATION_SEC: 480,
  /** Các mốc cảnh báo (giây còn lại): 120s và 30s. */
  WARNING_THRESHOLDS_SEC: Object.freeze([120, 30]),
  /** Chu kỳ tick của bộ đếm (ms). Thời gian thực được tính theo chênh lệch đồng hồ, không đếm số tick. */
  TICK_INTERVAL_MS: 250,
  /**
   * Giới hạn chênh lệch tối đa giữa hai tick (ms).
   * Tab bị ẩn/throttle hoặc máy ngủ sẽ không làm ca bị trừ cả đoạn thời gian dài.
   */
  MAX_TICK_DELTA_MS: 5000,
});

/** Cảnh báo QC. */
export const QC_CONFIG = Object.freeze({
  /** Bật cảnh báo khi sai liên tiếp từ ngưỡng này trở lên. */
  CONSECUTIVE_WRONG_THRESHOLD: 2,
  /** Bật cảnh báo khi độ tin cậy (trust) của NPC <= ngưỡng này. */
  LOW_TRUST_THRESHOLD: 25,
});

/** Combo. */
export const COMBO_CONFIG = Object.freeze({
  /** Mỗi câu đúng cộng 1 vào chuỗi combo. */
  INCREMENT_PER_CORRECT: 1,
  /**
   * Bậc hệ số theo độ dài chuỗi. `min` là chuỗi đúng tối thiểu để vào bậc.
   * Ngưỡng 3 / 6 / 10 là giá trị mặc định tự chọn (bộ luật chỉ chốt các hệ số x1 / x1.2 / x1.5 / x2);
   * muốn đổi chỉ cần sửa ở đây hoặc truyền `config.TIERS`.
   */
  TIERS: Object.freeze([
    Object.freeze({ min: 0, multiplier: 1 }),
    Object.freeze({ min: 3, multiplier: 1.2 }),
    Object.freeze({ min: 6, multiplier: 1.5 }),
    Object.freeze({ min: 10, multiplier: 2 }),
  ]),
});

/** Độ tin cậy NPC. */
export const TRUST_CONFIG = Object.freeze({
  MIN: 0,
  MAX: 100,
  /** Giá trị mặc định cho mọi uid chưa có dữ liệu. */
  DEFAULT: 50,
  CORRECT_DELTA: 3,
  WRONG_DELTA: -5,
  /** Thử thách mù nghĩa: sai bị trừ nặng hơn. */
  BLIND_WRONG_DELTA: -8,
  /** Thử thách mù nghĩa: đúng cộng như câu đúng thường. */
  BLIND_CORRECT_DELTA: 3,
});

/** Nhật ký lỗi / mục mới / tim. */
export const MISTAKE_CONFIG = Object.freeze({
  /** Cứ 15 mục mới thì được thưởng tim. */
  NEW_ITEMS_PER_HEART: 15,
  /** Số tim mỗi lần đạt mốc: +1. */
  HEARTS_PER_REWARD: 1,
  /** Số tim ban đầu. */
  INITIAL_HEARTS: 0,
  /** Số lần lịch sử lỗi tối đa được giữ lại (xóa bản cũ nhất khi vượt). */
  MAX_HISTORY: 500,
  /** Một mục sai được coi là đã khắc phục sau số lần đúng liên tiếp này (sau lần sai gần nhất). */
  RESOLVE_AFTER_CORRECT: 1,
});

/** Thử thách mù nghĩa. */
export const BLIND_CONFIG = Object.freeze({
  /** Chỉ cho phép trong chế độ kiểm tra và ôn tập. */
  ALLOWED_MODES: Object.freeze(['check', 'review']),
  /** Chuỗi thay thế khi ẩn nghĩa. */
  MASK: '???',
  /** Các tên trường có thể chứa nghĩa tiếng Việt (trường nào có trong mục sẽ bị ẩn). */
  MEANING_KEYS: Object.freeze(['meaning', 'nghia', 'vi', 'vietnamese', 'translation']),
  /** Các tên trường phụ chứa đáp án chấp nhận thêm (bị loại khỏi bản hiển thị). */
  ACCEPTED_KEYS: Object.freeze(['acceptedAnswers', 'accepted']),
  /** Các tên trường chứa từ/cụm cần đoán nghĩa. */
  TERM_KEYS: Object.freeze(['term', 'word', 'text', 'headword', 'front']),
  /** Các tên trường chứa mã mục. */
  ID_KEYS: Object.freeze(['id', 'itemId']),
  /** Ký tự tách nhiều nghĩa trong một đáp án. */
  ANSWER_SEPARATORS: /[;,/|]/,
  /** false: phải gõ đúng dấu tiếng Việt (ma ≠ mà). */
  IGNORE_DIACRITICS: false,
  /** Số thử thách đang mở tối đa (cũ nhất bị bỏ khi vượt). */
  MAX_ACTIVE_CHALLENGES: 50,
  /** Tên chế độ (kể cả tiếng Việt) quy về chế độ chuẩn. */
  MODE_ALIASES: Object.freeze({
    check: 'check',
    'kiểm tra': 'check',
    'kiem tra': 'check',
    kiem_tra: 'check',
    kiemtra: 'check',
    review: 'review',
    'ôn tập': 'review',
    'on tap': 'review',
    on_tap: 'review',
    ontap: 'review',
  }),
});

/** Cờ mặc định của bộ điều phối index.js. */
export const SYSTEMS_CONFIG = Object.freeze({
  /** true: từ chối nhận câu trả lời khi ca không ở trạng thái đang chạy. */
  REQUIRE_RUNNING_SHIFT: false,
  /** true: tự lưu lại khi tab bị ẩn / đóng. */
  BIND_PAGE_LIFECYCLE: true,
});
