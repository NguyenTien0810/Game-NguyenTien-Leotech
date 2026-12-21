/**
 * util.js
 * Tiện ích nhỏ dùng chung cho các system. Không phụ thuộc module nào khác.
 */

/** Tạo lỗi có mã (`error.code`) và phạm vi (`error.scope`) để dễ bắt và dễ đọc log. */
export function createSystemError(scope, code, message, details) {
  const error = new Error(`[${scope}] ${code}: ${message}`);
  error.code = code;
  error.scope = scope;
  if (details !== undefined) {
    error.details = details;
  }
  return error;
}

export function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/** Sao chép sâu qua JSON (dữ liệu của systems luôn là JSON thuần). */
export function deepClone(value) {
  if (value === undefined) {
    return undefined;
  }
  return JSON.parse(JSON.stringify(value));
}

/** Trộn cấu hình nông: giá trị `overrides` (khác undefined) thay thế giá trị gốc. */
export function mergeConfig(base, overrides) {
  const merged = { ...base };
  if (isPlainObject(overrides)) {
    for (const [key, value] of Object.entries(overrides)) {
      if (value !== undefined) {
        merged[key] = value;
      }
    }
  }
  return merged;
}

/**
 * Bộ phát sự kiện tối giản. Lỗi trong một listener không làm hỏng listener khác
 * và không làm hỏng luồng game.
 */
export function createEmitter(allowedEvents, label) {
  const listeners = new Map();
  for (const eventName of allowedEvents) {
    listeners.set(eventName, new Set());
  }

  function assertEvent(eventName) {
    if (!listeners.has(eventName)) {
      throw createSystemError(
        label,
        'UNKNOWN_EVENT',
        `Sự kiện "${String(eventName)}" không tồn tại. Hợp lệ: ${allowedEvents.join(', ')}.`,
      );
    }
  }

  function on(eventName, handler) {
    assertEvent(eventName);
    if (typeof handler !== 'function') {
      throw createSystemError(label, 'INVALID_HANDLER', 'Trình xử lý sự kiện phải là hàm.');
    }
    listeners.get(eventName).add(handler);
    return () => off(eventName, handler);
  }

  function off(eventName, handler) {
    assertEvent(eventName);
    listeners.get(eventName).delete(handler);
  }

  function emit(eventName, payload) {
    assertEvent(eventName);
    for (const handler of [...listeners.get(eventName)]) {
      try {
        handler(payload);
      } catch (error) {
        console.error(`[${label}] Lỗi trong trình xử lý sự kiện "${eventName}":`, error);
      }
    }
  }

  function clear() {
    for (const set of listeners.values()) {
      set.clear();
    }
  }

  return { on, off, emit, clear };
}
