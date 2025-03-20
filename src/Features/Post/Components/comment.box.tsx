import { Button, Textarea } from "@material-tailwind/react";
import { PaperPlane } from "@phosphor-icons/react";

function CommentBox({ currentComment , createComment, setComment }) {
    return (
        <div className='mt-5'>
            <Textarea
                label='comment'
                onChange={(e) => setComment(e.target.value)}
                value={currentComment}
            />
            <Button
                size='lg'
                className='flex items-center'
                onClick={createComment}
            >
                <PaperPlane> </PaperPlane> Comment
            </Button>
        </div>
    );
}

export default CommentBox;
