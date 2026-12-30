'use client'
import { Box, FormLabel, Stack, TextField } from "@mui/material";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface ControlledFieldProp <T extends FieldValues>{
    control : Control<T>,
    name : Path<T>,
    label ?: string,
    type ?: "password" | "text"
}

export default function ControlledField <T extends FieldValues>({
    control,
    name,
    label,
    type
} : ControlledFieldProp<T>) {
    

    return (
        <Stack>
            <FormLabel>{label}</FormLabel>
            <Controller
                control={control}
                name = {name}
             
                render={({field, fieldState:{error}}) => (
                    <TextField 
                    {...field}
                    fullWidth
                    type={type}
                    error ={!!error}
                    helperText={error?.message}
                    size="small"
                    />
                )}

            />
        </Stack>
    )
}