"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  FireStoreCollection: true,
  formatSendMessage: true,
  formatLatestMessage: true
};
Object.defineProperty(exports, "FireStoreCollection", {
  enumerable: true,
  get: function () {
    return _firestore2.FireStoreCollection;
  }
});
Object.defineProperty(exports, "formatLatestMessage", {
  enumerable: true,
  get: function () {
    return _messageFormatter.formatLatestMessage;
  }
});
Object.defineProperty(exports, "formatSendMessage", {
  enumerable: true,
  get: function () {
    return _messageFormatter.formatSendMessage;
  }
});
var _reactNativeAesCrypto = _interopRequireDefault(require("react-native-aes-crypto"));
var _firestore = require("./services/firebase/firestore");
var _rnAdapter = require("./services/firebase/rn-adapter");
var _rnProvider = require("@saigontechnology/firebase-chat-shared/rnProvider");
var _firebase = require("./services/firebase");
Object.keys(_firebase).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _firebase[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _firebase[key];
    }
  });
});
var _chat = require("./chat");
Object.keys(_chat).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _chat[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _chat[key];
    }
  });
});
var _hooks = require("./hooks");
Object.keys(_hooks).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _hooks[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _hooks[key];
    }
  });
});
var _action = require("./reducer/action");
Object.keys(_action).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _action[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _action[key];
    }
  });
});
var _message = require("./interfaces/message");
Object.keys(_message).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _message[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _message[key];
    }
  });
});
var _conversation = require("./interfaces/conversation");
Object.keys(_conversation).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _conversation[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _conversation[key];
    }
  });
});
var _storage = require("./interfaces/storage");
Object.keys(_storage).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _storage[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _storage[key];
    }
  });
});
var _firestore2 = require("./interfaces/firestore");
var _messageFormatter = require("./utilities/messageFormatter");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// Auto-register RN platform adapters so consumers don't have to wire them.
_firestore.FirestoreServices.getInstance().setFirestoreClient((0, _rnAdapter.createRNFirestoreClient)());
_firestore.FirestoreServices.getInstance().setCryptoProvider(new _rnProvider.RNAesCryptoProvider(_reactNativeAesCrypto.default));