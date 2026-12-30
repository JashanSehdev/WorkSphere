import z from "zod";

export const signupSchema = z.object({
    username : z.string().min(4, "Username required atleast 4 characters"),
    email : z.email(),
    password : z.string().min(12, "password must be atleast 12 characters"),
    confirmPassword : z.string().min(1, "Confirming password is mandatory"),
}). refine((data) => data.password === data.confirmPassword, {
    message : "password should match with confirm password",
    path : ['confirmPassword']
})

export type SignupInput = z.infer<typeof signupSchema>

export const dummySignup : SignupInput ={
    username : "",
    email : "",
    password : "",
    confirmPassword : ""
}