import { Typography } from "@material-tailwind/react";
import React from "react";
export function CommentSection({ comment }) {
    return (
        <div className='space-y-2'>
            <Typography variant='h5' className='font-semibold'>
                {comment.userId.firstname + " " + comment.userId.lastname}
            </Typography>

            <Typography variant='paragraph' className='text-sm text-gray-600'>
                {new Date(comment.createdAt).toLocaleDateString("en-GB")}
            </Typography>

            <Typography variant='paragraph' className='text-gray-800 text-xl'>
                {comment.comment}
            </Typography>
        </div>
    );
}
