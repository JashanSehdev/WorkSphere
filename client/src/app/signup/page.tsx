import { Box, Paper } from "@mui/material";
import SignUpForm from "../ui/signup/signup-form";
import styles from './signup-main.module.css'

export default function SignupPage() {

    return (
        <Box>

        
        <Paper className={styles.form_container}>
            <SignUpForm/>   

        </Paper>
        </Box>

    )
}