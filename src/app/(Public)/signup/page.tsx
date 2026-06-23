"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { signupAction } from "@/store/actions/authAction";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { PUBLIC_PATH } from "@/utils/constant";
import { SignupFormData } from "@/types/authType";
import { createAuthValidator, signupValidationRules } from "@/utils/validators/authValidator";

const defaultForm: SignupFormData = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const validator = useRef(createAuthValidator());

  const [form, setForm] = useState<SignupFormData>(defaultForm);
  const [isLoading, setIsLoading] = useState(false);
  const [, forceUpdate] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    validator.current.showMessageFor(name);
    forceUpdate((n) => n + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validator.current.allValid()) {
      validator.current.showMessages();
      forceUpdate((n) => n + 1);
      return;
    }

    setIsLoading(true);
    try {
      const res = await (dispatch as any)(signupAction(form));
      if (res?.success) {
        router.push(PUBLIC_PATH.LOGIN);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <Card className="bg-white shadow-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="text-5xl mb-3">📺</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Join Us</h1>
          <p className="text-gray-600">Create your account to get started</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <Input
              label="Full Name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              onBlur={() => { validator.current.showMessageFor("name"); forceUpdate((n) => n + 1); }}
              placeholder="Enter your full name"
              disabled={isLoading}
              className="text-gray-900"
            />
            <div className="text-red-500 text-sm mt-1">
              {validator.current.message("name", form.name, signupValidationRules.name)}
            </div>
          </div>

          {/* Email */}
          <div>
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={() => { validator.current.showMessageFor("email"); forceUpdate((n) => n + 1); }}
              placeholder="Enter your email"
              disabled={isLoading}
              className="text-gray-900"
            />
            <div className="text-red-500 text-sm mt-1">
              {validator.current.message("email", form.email, signupValidationRules.email)}
            </div>
          </div>

          {/* Password */}
          <div>
            <Input
              label="Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              onBlur={() => { validator.current.showMessageFor("password"); forceUpdate((n) => n + 1); }}
              placeholder="Enter your password"
              disabled={isLoading}
              className="text-gray-900"
            />
            <div className="text-red-500 text-sm mt-1">
              {validator.current.message("password", form.password, signupValidationRules.password)}
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              onBlur={() => { validator.current.showMessageFor("confirmPassword"); forceUpdate((n) => n + 1); }}
              placeholder="Confirm your password"
              disabled={isLoading}
              className="text-gray-900"
            />
            <div className="text-red-500 text-sm mt-1">
              {validator.current.message(
                "confirmPassword",
                form.confirmPassword,
                `${signupValidationRules.confirmPassword}|in:${form.password}`
              )}
            </div>
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2 text-sm text-gray-600">
            <input type="checkbox" required className="mt-1" disabled={isLoading} />
            <span>I agree to the Terms of Service and Privacy Policy</span>
          </label>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 text-lg font-semibold"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <Spinner size="sm" />
                <span>Creating account...</span>
              </div>
            ) : (
              "Create Account"
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-gray-500 text-sm">Already have an account?</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        <Link
          href={PUBLIC_PATH.LOGIN}
          className="block w-full text-center py-2.5 px-4 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          Sign In Instead
        </Link>
      </Card>

      <p className="text-center text-gray-400 text-sm mt-6">
        © 2024 TV Show Explorer. All rights reserved.
      </p>
    </div>
  );
}
