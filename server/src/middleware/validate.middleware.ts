import { NextFunction, Request, Response } from "express";
import z, { safeParse } from "zod";
import { ZodSchema } from "zod/v3";


export function validate (schema : z.ZodType) {

    return (
        req : Request,
        res : Response,
        next : NextFunction
    ) => {

        const result = schema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message : 'validation failed',
                errors : result.error.issues
            });
        }

        req.body = result.data;

        next()
    };
}