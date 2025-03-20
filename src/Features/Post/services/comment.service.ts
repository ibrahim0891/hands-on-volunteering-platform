import axiosInstance from "../../../services/axios";



export const submitComment = async (
    postId: string,
    comment: string
) => {
    try {
        const response = await axiosInstance.post(
            `/posts/comment/${postId}`,
            {
                comment,
            }
        );
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export const replyComment = async ( 
    commentId: string,
    replyText: string
) => { 
    try { 
        const response = await axiosInstance.post(
            `/posts/reply/${commentId}`,
            {
            reply: replyText,
            }
        );
        return response.data;
    } catch (error) {
        console.log(error);
    }
};
