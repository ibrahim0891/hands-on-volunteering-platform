import { CaretDown } from "@phosphor-icons/react";
import React from "react";

function ReplyViewToggler({ toggleReplySection, comment, openReplies }) {
    return (
        <button
            onClick={() => toggleReplySection(comment._id)}
            className='flex items-center gap-2 text-blue-900'
        >
            {openReplies[comment._id] ? "Hide" : "View"}{" "}
            {comment.replies.length} replies
            <span>
                <CaretDown
                    size={16}
                    className={
                        "transition-transform duration-75 " +
                        (openReplies[comment._id] ? "rotate-180" : "rotate-0")
                    }
                />
            </span>
        </button>
    );
}

export default ReplyViewToggler;
