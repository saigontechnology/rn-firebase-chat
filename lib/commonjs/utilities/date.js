"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.formatConversationTime = void 0;
Object.defineProperty(exports, "formatDate", {
  enumerable: true,
  get: function () {
    return _firebaseChatShared.formatDate;
  }
});
Object.defineProperty(exports, "formatTime", {
  enumerable: true,
  get: function () {
    return _firebaseChatShared.formatTime;
  }
});
exports.getServerTimestamp = exports.getCurrentTimestamp = void 0;
Object.defineProperty(exports, "timeFromNow", {
  enumerable: true,
  get: function () {
    return _firebaseChatShared.timeFromNow;
  }
});
var _firestore = require("@react-native-firebase/firestore");
var _dayjs = _interopRequireDefault(require("dayjs"));
var _firebaseChatShared = require("@saigontechnology/firebase-chat-shared");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// Re-export platform-agnostic date helpers from shared

/** RN-specific: uses Firebase Timestamp for millisecond-accurate current time. */
const getCurrentTimestamp = () => {
  const {
    seconds,
    nanoseconds
  } = _firestore.Timestamp.now();
  return Math.floor(seconds * 1000 + nanoseconds / 1000000);
};

/** RN-specific: Firestore server timestamp FieldValue. */
exports.getCurrentTimestamp = getCurrentTimestamp;
const getServerTimestamp = () => (0, _firestore.serverTimestamp)();

/** Formats a Firestore timestamp (number | { toMillis() }) for conversation list display. */
exports.getServerTimestamp = getServerTimestamp;
const formatConversationTime = timestamp => {
  if (!timestamp) return '';
  const ms = typeof timestamp === 'number' ? timestamp : typeof timestamp.toMillis === 'function' ? timestamp.toMillis() : null;
  if (!ms) return '';
  const date = (0, _dayjs.default)(ms);
  const now = (0, _dayjs.default)();
  if (date.isSame(now, 'day')) {
    return date.format('hh:mm A');
  }
  if (now.diff(date, 'day') < 7) {
    return date.format('ddd');
  }
  return date.format('MMM D');
};
exports.formatConversationTime = formatConversationTime;