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
import { RegisterSchema, RegisterSchemaType } from "@/Register.Schema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { Axios } from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner"
import { set } from "zod";

export default function Register() {
  let router = useRouter()
  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(RegisterSchema),
  });
  async function handleRegister(values: RegisterSchemaType) 
  {
    try
    {
      let res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup',values)
      console.log(res);
      if (res.data.message ==='success') {
        toast.success(res.data.message || "Registration successful");
        form.reset();
        setTimeout(() => {
          router.push('/login')
        }), 1000;
      }
    }
    catch(error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
}

  }
  return (
    <div className="flex justify-center items-center h-[100vh]">
      <div className="w-1/2 mx-auto flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-center">Register Now</h1>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleRegister)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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

            <FormField
              control={form.control}
              name="rePassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Re-enter Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-1/2 mx-auto my-3 !bg-emerald-800 cursor-pointer hover:!bg-emerald-900"
            >
              Register
            </Button>
            <h1></h1>
          </form>
        </Form>
      </div>
    </div>
  );
}
