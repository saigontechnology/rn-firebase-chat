"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  createRNFirestoreClient: true,
  FirebaseStorageProvider: true
};
Object.defineProperty(exports, "FirebaseStorageProvider", {
  enumerable: true,
  get: function () {
    return _chatStorageProviders.FirebaseStorageProvider;
  }
});
Object.defineProperty(exports, "createRNFirestoreClient", {
  enumerable: true,
  get: function () {
    return _rnAdapter.createRNFirestoreClient;
  }
});
var _user = require("./user");
Object.keys(_user).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _user[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _user[key];
    }
  });
});
var _firestore = require("./firestore");
Object.keys(_firestore).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _firestore[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _firestore[key];
    }
  });
});
var _rnAdapter = require("./rn-adapter");
var _chatStorageProviders = require("@saigontechnology/chat-storage-providers");