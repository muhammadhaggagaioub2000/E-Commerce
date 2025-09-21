import * as z from "zod";

export const RegisterSchema = z
    .object({

         name: z.string().nonempty("Name is required")
         .min(3, "Name must be at least 3 characters long")
         .max(20, "Name must be at most 20 characters long"),

        email: z.email()
        .nonempty("Email is required"),

        password: z.string()
        .min(6, "Password must be at least 6 characters long")
        .nonempty("Password is required"),
        
        rePassword: z.string()
        .min(6, "Password must be at least 6 characters long")
        .nonempty("Password is required"),

        phone:z.string()
        .regex(/^(?:\+?20|0)?1[0125][0-9]{8}$/)
        .nonempty("Phone number is required"),
    })
    .refine((object) => object.password === object.rePassword, {
        error: "Passwords do not match",
        path: ["repassword"],
    });

    export type RegisterSchemaType = z.infer<typeof RegisterSchema>;