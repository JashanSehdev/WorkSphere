"use client";
import ControlledField from "@/components/form-inputs/controller-field";
import { Button, Divider, Stack, Typography } from "@mui/material";
import { SubmitHandler, useForm } from "react-hook-form";
import { emptyLogin, LoginInput, loginSchema } from "./login-form.type";
import styles from "./login-form.module.css";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import GoogleButton from "@/components/auth/buttons/google-button";

export default function LoginForm() {
  const { control, handleSubmit } = useForm<LoginInput>({
    defaultValues: emptyLogin,
    resolver : zodResolver(loginSchema)
  });

  const onSubmit: SubmitHandler<LoginInput> = (data) => {
    signInWithEmailAndPassword(auth, data.email, data.password)
    .then((userCredentials) => console.log(userCredentials))
    .catch((error) => console.error(error))
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack>
        <ControlledField label="Email" name="email" control={control} />

        <ControlledField label="Password" type="password" name="password" control={control} />
      </Stack>

      <Button type="submit" variant="contained" className={styles.submit_button}>
        Login
      </Button>

      <Divider> OR </Divider>

      <GoogleButton />

      <Stack direction={"row"} spacing={1}>
        <Typography> Do not have an account</Typography>
        <Link href="/signup">
          <Typography className={styles.redirect_text}>Sign up</Typography>
        </Link>
      </Stack>
    </form>
  );
}
