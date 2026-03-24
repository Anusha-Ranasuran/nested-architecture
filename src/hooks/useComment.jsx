import React, { useState } from "react";

const useComment = (initialComments) => {
  const [comments, setComments] = useState(initialComments);

  const insertComment = (commentId, content) => {
    const newComment = {
      id: Date.now(),
      content,
      votes: 0,
      timestamp: new Date().toISOString(),
      replies: [],
    };
    const insertNode = (tree, commentId, newComment) => {
        return tree.map(()=> {
            
        })
    };

    if (commentId) {
      setComments((prev) => insertNode(prev, commentId, newComment));
    } else {
      setComments((prev) => [newComment, ...prev]);
    }
  };
  return {
    comments,
  };
};

export default useComment;
