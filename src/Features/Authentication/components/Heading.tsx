import { Typography } from "@material-tailwind/react";
import { UserCircle } from "@phosphor-icons/react";
import React from "react";

export function Heading({pageTitle}) {
    return (
        <>
            <UserCircle size={48}></UserCircle>
            <Typography variant='h2'>HandsON</Typography>
            <Typography variant='paragraph'>
                Expand your valuable hand for the humanity
            </Typography>
            <Typography variant='h4'>{pageTitle}</Typography>
        </>
    );
}
