import {  Collapse, Typography } from "@material-tailwind/react";
 
export function ReplySection({ openReplies, comment }) {
    return (
        <Collapse open={openReplies[comment._id]}>
            {comment.replies.map((reply: any) => (
                <div
                    key={reply._id}
                    className='space-y-3 border-l-2 ml-6 rounded-lg border-blue-gray-100 mt-4 p-5 hover:bg-blue-gray-50/30 transition-colors duration-200'
                >
                    <Typography
                        variant='h5'
                        className='font-semibold text-blue-gray-800 flex items-center gap-2'
                    >
                        {reply.userId.firstname + " " + reply.userId.lastname}
                    </Typography>

                    <Typography
                        variant='paragraph'
                        className='text-sm text-blue-gray-500 font-medium'
                    >
                        {new Date(reply.createdAt).toLocaleDateString("en-GB")}
                    </Typography>

                    <Typography
                        variant='paragraph'
                        className='text-blue-gray-700 text-md leading-relaxed'
                    >
                        {reply.replyText}
                    </Typography>
                </div>
            ))}
        </Collapse>
    );
}
