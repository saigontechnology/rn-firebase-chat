"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createRNFirestoreClient = void 0;
var _app = require("@react-native-firebase/app");
var _firestore = require("@react-native-firebase/firestore");
const NATIVE_CURSOR = Symbol('rn-firestore-native-cursor');
const buildQuery = (collRef, constraints) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const qc = [];
  if (constraints?.where) {
    for (const [field, op, value] of constraints.where) {
      qc.push((0, _firestore.where)(field, op, value));
    }
  }
  if (constraints?.orderBy) {
    for (const [field, dir] of constraints.orderBy) {
      qc.push((0, _firestore.orderBy)(field, dir));
    }
  }
  if (typeof constraints?.limit === 'number') {
    qc.push((0, _firestore.limit)(constraints.limit));
  }
  if (constraints?.startAfter) {
    const native = constraints.startAfter[NATIVE_CURSOR];
    if (native) qc.push((0, _firestore.startAfter)(native));
  }
  return qc.length > 0 ? (0, _firestore.query)(collRef, ...qc) : collRef;
};
const wrapDocSnapshot = snap => ({
  id: snap.id,
  exists: snap.exists(),
  data: () => snap.data()
});
const wrapQueryDocSnapshot = snap => {
  const wrapped = {
    id: snap.id,
    exists: true,
    data: () => snap.data()
  };
  Object.defineProperty(wrapped, NATIVE_CURSOR, {
    value: snap,
    enumerable: false
  });
  return wrapped;
};
const wrapQuerySnapshot = snap => ({
  docs: snap.docs.map(wrapQueryDocSnapshot),
  docChanges: () => snap.docChanges().map(change => ({
    type: change.type,
    doc: wrapQueryDocSnapshot(change.doc)
  }))
});
const wrapDocRef = ref => ({
  id: ref.id,
  path: ref.path,
  get: () => (0, _firestore.getDoc)(ref).then(wrapDocSnapshot),
  set: (data, options) => (0, _firestore.setDoc)(ref, data, options ?? {}),
  update: data => (0, _firestore.updateDoc)(ref, data),
  delete: () => (0, _firestore.deleteDoc)(ref),
  onSnapshot: cb => (0, _firestore.onSnapshot)(ref, snap => {
    if (snap) cb(wrapDocSnapshot(snap));
  })
});
const wrapCollectionRef = collRef => ({
  path: collRef.path,
  doc: id => wrapDocRef(id ? (0, _firestore.doc)(collRef, id) : (0, _firestore.doc)(collRef)),
  add: data => (0, _firestore.addDoc)(collRef, data).then(wrapDocRef),
  get: constraints => (0, _firestore.getDocs)(buildQuery(collRef, constraints)).then(wrapQuerySnapshot),
  count: async constraints => {
    const snap = await (0, _firestore.getCountFromServer)(buildQuery(collRef, constraints));
    return snap.data().count;
  },
  onSnapshot: (constraints, cb) => (0, _firestore.onSnapshot)(buildQuery(collRef, constraints), snap => {
    if (snap) cb(wrapQuerySnapshot(snap));
  })
});
const fieldValues = {
  serverTimestamp: () => (0, _firestore.serverTimestamp)(),
  increment: n => (0, _firestore.increment)(n),
  timestampNow: () => _firestore.Timestamp.now()
};
const createRNFirestoreClient = () => {
  const db = (0, _firestore.getFirestore)((0, _app.getApp)());
  return {
    collection: path => wrapCollectionRef((0, _firestore.collection)(db, path)),
    fieldValues
  };
};
exports.createRNFirestoreClient = createRNFirestoreClient;