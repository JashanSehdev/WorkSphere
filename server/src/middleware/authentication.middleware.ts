import { NextFunction, Request, Response } from "express";
import { firebaseAuth } from "../config/firebase.config.js";
import { DecodedIdToken } from "firebase-admin/auth";


export async function AuthMiddleware (req :  Request, res : Response, next : NextFunction) {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({message : 'unauthorized'});
    }

    const idToken = authHeader.split(" ")[1];
    try{
         const decodedToken = await firebaseAuth.verifyIdToken(idToken)
         req.firebaseUser = decodedToken;
         next()
    } catch (error) {
        console.error(error)
        return res.status(401).json({ message : "Invalid or Expired Token"});
    }
}