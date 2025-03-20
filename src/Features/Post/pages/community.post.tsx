import { ReplySection } from "./../Components/ReplySection";
import { CommentSection } from "./../Components/CommentSection";
import { useMutation, useQuery } from "@tanstack/react-query";
import axiosInstance from "../../../services/axios";
import { Link, useParams } from "react-router";
import {
    Button,
    Card,
    Collapse,
    Textarea,
    Typography,
} from "@material-tailwind/react";
import { CaretDown, CaretLeft, PaperPlane } from "@phosphor-icons/react";
import { useState } from "react";
import { replyComment, submitComment } from "../services/comment.service";
import CommentBox from "../Components/comment.box";
import Reply from "../Components/reply.toggler";
import ReplyViewToggler from "../Components/reply.toggler";
import TitleBar from "../../../components/title.bar";

const ReplyInput = ({ replyState, replyTrigger, setReplyUI }) => {
    const setReply = replyState.setReply;
    const reply = replyState.reply;
    return (
        <>
            <div className='flex gap-4 items-center w-full'>
                <Textarea
                    label='Write your reply...'
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    className='min-h-[100px] resize-none'
                    size='lg'
                />
            </div>
            <div className="flex items-center gap-4 ">
                <Button variant='outlined' onClick={() => setReplyUI(false)}>
                    {" "}
                    Cancel{" "}
                </Button>
                <Button
                    className='flex items-center gap-2 px-6 py-3 h-fit'
                    variant='filled'
                    onClick={() => {
                        replyTrigger();
                    }}
                    ripple={true}
                >
                    <PaperPlane size={20} weight='bold' /> Reply
                </Button>
            </div>
        </>
    );
};

const CommunityPost = () => {
    const { id } = useParams();
    const [comment, setComment] = useState("");
    const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
    const [reply, setReply] = useState("");
    const [openReplies, setOpenReplies] = useState<{ [key: string]: boolean }>(
        {}
    );

    const postQuery = useQuery({
        queryKey: ["posts", id],
        queryFn: async () => {
            const response = await axiosInstance.get(`/posts/get/${id}`);
            console.log(response.data);
            return response.data;
        },
    });

    const makeComment = async () => {
        commentMutation.mutate();
    };

    const submitReply = async () => {
        replyMutation.mutate();
    };

    const replyMutation = useMutation({
        mutationFn: async () => {
            console.log(activeReplyId);
            const response = await replyComment(activeReplyId, reply);
            return response;
        },
        onSuccess: (data) => {
            console.log(data);
            postQuery.refetch();
            setComment("");
        },
    });

    const commentMutation = useMutation({
        mutationFn: async () => {
            const response = await submitComment(id, comment);
            return response;
        },
        onSuccess: (data) => {
            console.log(data);
            postQuery.refetch();
            setComment("");
        },
    });

    const toggleReplySection = (commentId: string) => {
        setOpenReplies((prev) => ({
            ...prev,
            [commentId]: !prev[commentId],
        }));
    };

    return (
        <Card className="p-6">
            <div className='p-4'>
                {postQuery.isLoading && <p> Loading... </p>}
                {postQuery.isError && <p> Error </p>}
                {postQuery.data?.data && (
                    <div>
                        <TitleBar
                            title={postQuery.data.data.title}
                            backLink='/home/community-feed'
                        />
                        <div className='space-y-2 mt-4'>
                            <Typography variant='lead'>
                                {postQuery.data.data.userId.firstname +
                                    " " +
                                    postQuery.data.data.userId.lastname}
                            </Typography>

                            <Typography variant='paragraph'>
                                {new Date(
                                    postQuery.data.data.createdAt
                                ).toLocaleDateString("en-GB")}
                            </Typography>

                            <Typography variant='paragraph' className='text-lg'>
                                {" "}
                                {postQuery.data.data.description}{" "}
                            </Typography>
                        </div>
                    </div>
                )}
            </div>

            {/* COMMENT SECTION */}
            <div className='space-y-3 mt-6'>
                <Typography variant='h4'> Discussions </Typography>
                {postQuery.data?.data.comments.map((comment: any) => (
                    <div
                        key={comment._id}
                        className='space-y-3 p-4 border rounded-lg mb-4 bg-gray-50'
                    >
                        <CommentSection comment={comment} />

                        {comment.replies.length > 0 && (
                            <ReplyViewToggler
                                openReplies={openReplies}
                                toggleReplySection={toggleReplySection}
                                comment={comment}
                            />
                        )}

                        <ReplySection
                            openReplies={openReplies}
                            comment={comment}
                        />

                        {activeReplyId === comment._id && (
                            <ReplyInput
                                replyState={{ reply, setReply }}
                                replyTrigger={submitReply}
                                setReplyUI={() => setActiveReplyId(null)}
                            />
                        )}
                        {activeReplyId !== comment._id && (
                            <Button
                                variant='text'
                                onClick={() => setActiveReplyId(comment._id)}
                            >
                                {" "}
                                Reply
                            </Button>
                        )}
                        <hr />
                    </div>
                ))}
            </div>

            <CommentBox
                currentComment={comment}
                setComment={setComment}
                createComment={makeComment}
            ></CommentBox>
        </Card>
    );
};

export default CommunityPost;
