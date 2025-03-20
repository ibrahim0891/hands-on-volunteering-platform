import { Input, Select, Typography  , Option, Button, Card, Textarea} from "@material-tailwind/react";
import { useState } from "react";
import { createPost } from "../services/createPost";
import { Navigate, useNavigate } from "react-router";
let urgencyLavel = ["Low", "Medium", "Urgent"];

const PostForm = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [urgency, setUrgency] = useState(urgencyLavel[0]); 
const navigate = useNavigate();

    const handleSubmit = async () => {
        const payload = {
            title,
            description,
            urgency,
        };
        const response = await createPost(payload);
        response?.success && navigate("/home/community-feed");
    };

    return (
        <Card className='space-y-4 p-8 mx-auto max-w-lg mt-12'>    
            <Typography variant='h3' color='blue-gray'>
                Create a new help request
            </Typography>
            <div className='flex flex-col gap-4'>
                <Input
                    type='text'
                    label='Title'
                    onChange={(e) => setTitle(e.target.value)}
                />
                <Textarea
                    type='text'
                    label='Description'
                    onChange={(e) => setDescription(e.target.value)}
                    type='text'
                    label='Description'
                    onChange={(e) => setDescription(e.target.value)}
                />
                <Select label='Urgency' value={urgency} onChange={(value) => setUrgency(value as string)}>
                    {urgencyLavel.map((urgency) => (
                        <Option value={urgency} className="px-4 py-2 ">
                            {urgency}
                        </Option>
                    ))}
                </Select>
            </div>
            <Button onClick={handleSubmit}> Submit </Button>
        </Card>
    );
};

export default PostForm;
