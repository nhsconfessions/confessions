import { useEffect, useState } from "react";
import { formatTime } from "../utils";
import CommentSection from "./CommentSection";

export default function ConfessionModal({
  confession,
  liked,
  onClose,
  onLike,
  onComment,
  fetchComments,
  onShare,
  onReport,
}) {
  const important = ["important", "important_cmt"].includes(confession.status);
  const commentsDisabled = confession.status === "important";
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    setShareCopied(false);
  }, [confession.uuid]);

  const handleShare = async () => {
    if (typeof onShare === "function") {
      const ok = await onShare(confession);
      if (ok) {
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 2000);
      }
    }
  };

  return (
    <div
      className="confession_modal_wrapper"
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết confession #${confession.number || 0}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className={`modal_box confession_pane${commentsDisabled ? " announcement_box" : ""}`}>
        <div className="modal_pane_header">
          <div className={`confession_title${important ? " important_title" : ""}`}>
            {important ? "🚨 " : ""}Confession #{String(confession.number || 0).padStart(3, "0")}
          </div>
          <div className="modal_pane_header_actions">
            <button
              type="button"
              className={`share_btn${shareCopied ? " copied" : ""}`}
              title={shareCopied ? "Đã sao chép liên kết" : "Chia sẻ confession"}
              aria-label={shareCopied ? "Đã sao chép liên kết" : "Chia sẻ confession"}
              onClick={handleShare}
            >
              <i className={`fa-solid ${shareCopied ? "fa-check" : "fa-share-nodes"}`} />
            </button>

            {!important && (
              <button
                type="button"
                className="report_btn"
                title="Báo cáo confession"
                aria-label="Báo cáo confession"
                onClick={() => typeof onReport === "function" && onReport(confession)}
              >
                <i className="fa-solid fa-flag" />
              </button>
            )}

            <button
              type="button"
              className="close_modal_btn pane_close_btn"
              title="Đóng"
              aria-label="Đóng"
              onClick={onClose}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
        </div>

        <div className="confession_content modal_content_scroll">
          <p>{confession.content}</p>
        </div>

        <div className="modal_pane_footer">
          <div className="confession_meta">
            <span className="confession_time">{formatTime(confession.time)}</span>
          </div>

          <div className="confession_actions">
            <button
              type="button"
              className={`heart_btn${liked ? " liked" : ""}`}
              onClick={() => onLike(confession.uuid)}
            >
              {liked ? "❤️" : "🤍"}{" "}
              <span className="heart_count">{confession.likes || 0}</span>
            </button>

            {!commentsDisabled && (
              <span className="comment_count_badge">
                💬 {confession.commentCount || 0} bình luận
              </span>
            )}
          </div>
        </div>
      </div>

      {!commentsDisabled && <div className="modal_box comments_pane">
        <div className="comments_pane_header">
          <div className="comments_pane_title">
            <i className="fa-solid fa-comments" />
            <span>Bình luận ({confession.commentCount || 0})</span>
          </div>
          <button
            type="button"
            className="close_modal_btn comments_close_btn"
            title="Đóng"
            aria-label="Đóng"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="comments_pane_body">
          <CommentSection
            confession={confession}
            onComment={onComment}
            fetchComments={fetchComments}
            isModalPane={true}
          />
        </div>
      </div>}
    </div>
  );
}

