"use client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react"


import { authClient } from "@/lib/auth-client";
import Link from "next/link"
import { redirect } from 'next/navigation';


export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const [regData, setRegData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",

  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>("")

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setRegData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (regData.password != regData.confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    authClient.signUp.email({
      email: regData.email,
      password: regData.password,
      name: regData.name,
    }, {
      onRequest: () => {
        setLoading(true);
      },
      onSuccess: (ctx) => {
        console.log("this is the response from the server:", ctx);
        setLoading(false);
        setError("")
        redirect("/")
      },
      onError: (ctx) => {
        setError(ctx.error.message || "An error occurred during sign up.");
        setLoading(false);
      }
    }).finally(() => setLoading(false));
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create your account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input name="name" value={regData.name} onChange={handleChange} id="name" type="text" placeholder="John Doe" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  name="email"
                  value={regData.email}
                  onChange={handleChange}
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input name="password" value={regData.password} onChange={handleChange} id="password" type="password" required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirmPassword">
                      Confirm Password
                    </FieldLabel>
                    <Input name="confirmPassword" value={regData.confirmPassword} onChange={handleChange} id="confirmPassword" type="password" required />
                  </Field>
                </Field>
                <FieldDescription>
                  Must be at least 8 characters long.
                </FieldDescription>
              </Field>
              <Field>
                <Button type="submit" disabled={loading}>{loading ? "Signing Up..." : "Create Account"}</Button>
                {error && (<div className="text-xs text-red-400">{error}</div>)}
                <FieldDescription className="text-center">
                  Already have an account? <Link href="/auth/login">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}
