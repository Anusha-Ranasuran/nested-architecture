import React, { useState } from "react";
import useComment from "../hooks/useComment";
import Comment from "./Comment";
import "../components/styles.css";

const NestedComments = ({
  comments,
  onSubmit = () => {},
  onEdit = () => {},
  onDelete = () => {},
}) => {
  const { comments: commentsData } = useComment(comments);
  const [userComment, setUserComment] = useState("");

  const handleChange = (e) => {
    setUserComment(e.target.value);
  };

  const handleSubmit = () => {
    if (userComment) {
      setUserComment("");
    }
  };

  const handleReply = () => {};

  return (
    <>
      <div className="add-comment">
        <textarea
          rows={3}
          cols={50}
          className="comment-area"
          value={userComment}
          onChange={handleChange}
          placeholder="Add a new comment.."
        />
        <button onClick={handleSubmit} className="comment-button">
          Add comment
        </button>
      </div>
      {commentsData.map((comment) => {
        return (
          <Comment
            key={comment.id}
            comment={comment}
            onSubmitComment={handleReply}
          />
        );
      })}
    </>
  );
};

export default NestedComments;
