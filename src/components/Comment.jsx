import React, { useState } from "react";

const Comment = ({ comment = {}, onSubmitComment = () => {} }) => {
  const [expand, setExpand] = useState(false);
  const [replyComment, setReplyComment] = useState("");
  const handleReplySubmit = () => {
    if (replyComment) {
      setReplyComment("");
    }
  };
  return (
    <div className="comment">
      <>
        <p className="comment-content">{comment.content}</p>
        <p className="comment-info">Votes: {comment.votes}</p>
        <p className="comment-info">
          {new Date(comment.timestamp).toLocaleString()}
        </p>
      </>
      <div className="comment-actions">
        <button className="comment-button" onClick={() => setExpand(!expand)}>
          {expand ? "Hide Reply" : "Reply"}
        </button>
        <button className="comment-button">Edit</button>
        <button className="comment-button">Delete</button>
      </div>

      {expand && (
        <div className="comment-replies">
          <div className="add-comment">
            <textarea
              rows={3}
              cols={50}
              className="comment-area"
              value={replyComment}
              onChange={(e) => setReplyComment(e.target.value)}
              placeholder="Add a new comment.."
            />
            <button onClick={handleReplySubmit} className="comment-button">
              Add comment
            </button>
          </div>
          {comment?.replies?.map((reply) => {
            return <Comment key={reply.id} comment={reply} onSubmitComment={onSubmitComment} />;
          })}
        </div>
      )}
    </div>
  );
};

export default Comment;
