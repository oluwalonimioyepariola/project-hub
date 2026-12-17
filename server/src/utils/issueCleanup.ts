import { Types } from 'mongoose';

import Comment from 'models/comments';
import Notification from 'models/notifications';

/**
 * Removes data that belongs to deleted issues (comments and notifications)
 * so nothing is left orphaned.
 */
export const removeIssueRelatedData = async (issueIds: Types.ObjectId[]) => {
  if (issueIds.length === 0) return;
  await Promise.all([
    Comment.deleteMany({ issue: { $in: issueIds } }),
    Notification.deleteMany({ issue: { $in: issueIds } }),
  ]);
};
