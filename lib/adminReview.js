// lib/adminReview.js
//
// Students write their own lectureProgress, so nothing in it can prove that an
// admin approved homework or confirmed a lecture. Those decisions live in
// students/{uid}.adminReviews[courseId][lectureId], which firestore.rules does
// not let a student change.

/** The admin's record for one lecture. keys: every id the lecture is known by. */
export function getAdminReview(student, courseId, keys) {
  const reviews = student?.adminReviews?.[courseId] || {};
  return keys.reduce((review, key) => ({ ...review, ...(reviews[key] || {}) }), {});
}

/** A homework decision counts only for the exact upload the admin looked at. */
function isReviewOfThisUpload(review, progress) {
  return Boolean(review.homeworkStatus)
    && (review.homeworkUploadedAt || "") === (progress.homeworkUploadedAt || "")
    && (review.homeworkFileURL || "") === (progress.homeworkFileURL || "");
}

/**
 * Lecture progress with the admin's decision applied.
 * homeworkConfirmed: the approval really came from an admin.
 * lectureConfirmed: an admin confirmed the lecture as complete.
 */
export function applyAdminReview(progress, review) {
  const result = {
    ...progress,
    homeworkConfirmed: false,
    lectureConfirmed: review.lectureConfirmed === true,
  };
  if (!isReviewOfThisUpload(review, progress)) return result;

  const approved = review.homeworkStatus === "approved";
  return {
    ...result,
    homeworkConfirmed: approved,
    homeworkApproved: approved,
    homeworkRejected: !approved,
    homeworkFeedback: review.homeworkFeedback || "",
    homeworkReviewedAt: review.homeworkReviewedAt || "",
    // A rejected student must be able to upload again.
    homeworkDone: approved ? progress.homeworkDone : false,
  };
}
