"use client";
import ControlledField from "@/components/form-inputs/controller-field";
import { SubmitHandler, useForm } from "react-hook-form";
import { dummySignup, SignupInput, signupSchema } from "./signup-form.type";
import { Button, Stack, Typography } from "@mui/material";
import styles from './signup.module.css'
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";


export default function SignUpForm() {
  const { control, handleSubmit } = useForm<SignupInput>({
    defaultValues: dummySignup,
    resolver : zodResolver(signupSchema)
    
  });

  const onSubmit : SubmitHandler<SignupInput> = (data) => {

    createUserWithEmailAndPassword(auth, data.email, data.password)
    .then((userCredentials) => console.log(userCredentials))
    .catch((error) => console.log(error));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} >
      <Stack spacing={1}>
        <ControlledField control={control} label="username" name="username" />

        <ControlledField control={control} label="email" name="email" />

        <ControlledField control={control} label="password" name="password" />

        <ControlledField
          control={control}
          label="Confirm Password"
          name="confirmPassword"
        />
      </Stack>

      <Button
        type="submit"
        variant="contained"
        className={styles.submit_button}
        >
        Signup
      </Button>

      <Stack direction={'row'} spacing={1}>
      <Typography > Already have an account</Typography>
      <Link href="/login">
      <Typography className={styles.redirect_text}>Log In</Typography>
      </Link>

      </Stack>
    </form>
  );
}
