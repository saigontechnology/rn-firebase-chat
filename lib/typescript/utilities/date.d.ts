export { formatDate, timeFromNow, formatTime, } from '@saigontechnology/firebase-chat-shared';
export declare const getCurrentTimestamp: () => number;
export declare const getServerTimestamp: () => import("@react-native-firebase/firestore").FieldValue;
export declare const formatConversationTime: (timestamp: number | unknown) => string;
