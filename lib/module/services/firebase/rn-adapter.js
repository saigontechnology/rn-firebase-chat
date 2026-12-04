"use strict";

import { getApp } from '@react-native-firebase/app';
import { getFirestore, collection as fsCollection, doc as fsDoc, addDoc, setDoc, updateDoc, deleteDoc, getDoc, getDocs, query, where, orderBy as fsOrderBy, limit as fsLimit, startAfter as fsStartAfter, onSnapshot, getCountFromServer, serverTimestamp, increment, Timestamp } from '@react-native-firebase/firestore';
const NATIVE_CURSOR = Symbol('rn-firestore-native-cursor');
const buildQuery = (collRef, constraints) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const qc = [];
  if (constraints?.where) {
    for (const [field, op, value] of constraints.where) {
      qc.push(where(field, op, value));
    }
  }
  if (constraints?.orderBy) {
    for (const [field, dir] of constraints.orderBy) {
      qc.push(fsOrderBy(field, dir));
    }
  }
  if (typeof constraints?.limit === 'number') {
    qc.push(fsLimit(constraints.limit));
  }
  if (constraints?.startAfter) {
    const native = constraints.startAfter[NATIVE_CURSOR];
    if (native) qc.push(fsStartAfter(native));
  }
  return qc.length > 0 ? query(collRef, ...qc) : collRef;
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
  get: () => getDoc(ref).then(wrapDocSnapshot),
  set: (data, options) => setDoc(ref, data, options ?? {}),
  update: data => updateDoc(ref, data),
  delete: () => deleteDoc(ref),
  onSnapshot: cb => onSnapshot(ref, snap => {
    if (snap) cb(wrapDocSnapshot(snap));
  })
});
const wrapCollectionRef = collRef => ({
  path: collRef.path,
  doc: id => wrapDocRef(id ? fsDoc(collRef, id) : fsDoc(collRef)),
  add: data => addDoc(collRef, data).then(wrapDocRef),
  get: constraints => getDocs(buildQuery(collRef, constraints)).then(wrapQuerySnapshot),
  count: async constraints => {
    const snap = await getCountFromServer(buildQuery(collRef, constraints));
    return snap.data().count;
  },
  onSnapshot: (constraints, cb) => onSnapshot(buildQuery(collRef, constraints), snap => {
    if (snap) cb(wrapQuerySnapshot(snap));
  })
});
const fieldValues = {
  serverTimestamp: () => serverTimestamp(),
  increment: n => increment(n),
  timestampNow: () => Timestamp.now()
};
export const createRNFirestoreClient = () => {
  const db = getFirestore(getApp());
  return {
    collection: path => wrapCollectionRef(fsCollection(db, path)),
    fieldValues
  };
};