import { auth } from "@/lib/firebase";
import { Button } from "@mui/material";
import { error } from "console";
import { GoogleAuthProvider, signInWithPopup, signInWithRedirect } from "firebase/auth";
import Image from "next/image";



export default function GoogleButton() {
    const provider = new GoogleAuthProvider()

    const handleClick = () => {
        signInWithPopup(auth, provider)
        .then((result) => console.log(result))
        .catch((error) => console.log(error))
    }

    return (
        <Button sx={{m:'0.5rem  0'}} onClick={handleClick}>
            <Image 
                alt = "googleIcon"
                src={"/googleIcon.png"}
                width={40}
                height={40}

                loading="lazy"
            />
        </Button>
    )
}