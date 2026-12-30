import { Box, Paper } from "@mui/material";
import LoginForm from "../ui/login/form/login-form";
import styles from './login-page.module.css'

export default function LoginPage() {

    return (
        <Box>
            <Paper className={styles.form_container}>
                <LoginForm />
            </Paper>
        </Box>
    )
}