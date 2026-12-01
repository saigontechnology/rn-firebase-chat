import type {
  CollectionReference,
  DocumentReference,
} from '@react-native-firebase/firestore';

export { FireStoreCollection } from '@saigontechnology/firebase-chat-shared';

export type FirestoreReference = CollectionReference | DocumentReference;
