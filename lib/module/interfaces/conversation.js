"use strict";

/**
 * Created by NL on 6/27/23.
 */

// Re-export shared enums and types that are platform-agnostic
export { MessageTypes, MessageStatus } from '@saigontechnology/firebase-chat-shared';

/** updatedAt is either a resolved ms timestamp or an opaque server-timestamp sentinel. */