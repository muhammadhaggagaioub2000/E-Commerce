"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { LoginSchema, LoginSchemaType } from "@/Login.Schema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { Axios } from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner"
import { set } from "zod";
import {signIn} from 'next-auth/react'

export default function Login() {
  let router = useRouter()
  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginSchema),
  });
  async function handleLogin (values: LoginSchemaType) 
  {
//     try
//     {
//       let res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin',values)
//       console.log(res);
//       if (res.data.message ==='success') {
//         toast.success(res.data.message || "Login successful");
//         form.reset();
//         setTimeout(() => {
//           router.push('/')
//         }), 1000;
//       }
//     }
//     catch(error: any) {
//       toast.error(error?.response?.data?.message || "Something went wrong");
// }
    const res = await signIn('credentials', 
      { email: values.email, 
        password: values.password,
         redirect: false,
         callbackUrl: '/'
      });
   if (res?.ok)
   {
    toast.success('Login successful',
      {
        position:'top-right',
        duration: 1000
      })
      window.location.href = res.url || '/';
    
   }
   else
   {
    toast.error(res?.error || "Something went wrong",
      {
        position:'top-right',
        duration: 1500
      })
   }
  }
  return (
    <div className="flex justify-center items-center h-[100vh]">
      <div className="w-1/2 mx-auto flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-center">Login Now</h1>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleLogin)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-1/2 mx-auto my-3 !bg-emerald-800 cursor-pointer hover:!bg-emerald-900"
            >
              Login
            </Button>
            <h1></h1>
          </form>
        </Form>
      </div>
    </div>
  );
}
