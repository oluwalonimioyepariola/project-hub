import { Types } from 'mongoose';

import Comment from 'models/comments';

/**
 * Removes data that belongs to deleted issues (comments) so nothing is left
 * orphaned.
 */
export const removeIssueRelatedData = async (issueIds: Types.ObjectId[]) => {
  if (issueIds.length === 0) return;
  await Comment.deleteMany({ issue: { $in: issueIds } });
};
