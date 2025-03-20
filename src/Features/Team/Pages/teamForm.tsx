import {
    Card,
    Input,
    Option,
    Select,
    Typography,
    Button,
} from "@material-tailwind/react";
import { useReducer } from "react";
import axiosInstance from "../../../services/axios";
import { useNavigate } from "react-router";

interface FormState {
    name: string;
    description: string;
    membershipType: string;
    teamLocation: string;
}

interface FormAction {
    type: string;
    field: string;
    value: string;
}

const TeamForm = () => {
    const initialState: FormState = {
        name: "",
        description: "",
        membershipType: "private",
        teamLocation: "",
    };

    const formReducer = (state: FormState, action: FormAction): FormState => {
        switch (action.type) {
            case "UPDATE_FIELD":
                return {
                    ...state,
                    [action.field]: action.value,
                };
            default:
                return state;
        }
    };

    const [state, dispatch] = useReducer(formReducer, initialState);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await axiosInstance.post("/team/create", state);
            navigate("/home/teams");
        } catch (error) {
            console.error("Failed to create team:", error);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <Card className="w-full max-w-2xl mx-auto p-6 shadow-lg">
                <Typography variant="h3" className="mb-6">
                    Create New Team
                </Typography>
                <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                    <Input
                        size="lg"
                        label="Team Name"
                        value={state.name}
                        onChange={(e) =>
                            dispatch({
                                type: "UPDATE_FIELD",
                                field: "name",
                                value: e.target.value,
                            })
                        }
                        required
                    />
                    <Input
                        size="lg"
                        label="Team Description"
                        value={state.description}
                        onChange={(e) =>
                            dispatch({
                                type: "UPDATE_FIELD",
                                field: "description",
                                value: e.target.value,
                            })
                        }
                        required
                    />
                    <Select
                        size="lg"
                        label="Team Type"
                        value={state.membershipType}
                        onChange={(value) =>
                            dispatch({
                                type: "UPDATE_FIELD",
                                field: "membershipType",
                                value: value || "private",
                            })
                        }
                    >
                        <Option value="private">Private</Option>
                        <Option value="public">Public</Option>
                    </Select>
                    <Input
                        size="lg"
                        label="Team Location"
                        value={state.teamLocation}
                        onChange={(e) =>
                            dispatch({
                                type: "UPDATE_FIELD",
                                field: "teamLocation",
                                value: e.target.value,
                            })
                        }
                        required
                    />
                    <Button
                        type="submit"
                        className="mt-4"
                        fullWidth
                        color="blue-gray"
                    >
                        Create Team
                    </Button>
                </form>
            </Card>
        </div>
    );
};

export default TeamForm;