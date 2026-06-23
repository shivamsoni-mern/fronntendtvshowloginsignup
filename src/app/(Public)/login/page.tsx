"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { loginAction } from "@/store/actions/authAction";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { PUBLIC_PATH, PRIVATE_PATH } from "@/utils/constant";
import { LoginFormData } from "@/types/authType";
import { createAuthValidator, loginValidationRules } from "@/utils/validators/authValidator";

const defaultForm: LoginFormData = {
  email: "",
  password: "",
};

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const validator = useRef(createAuthValidator());

  const [form, setForm] = useState<LoginFormData>(defaultForm);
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
      const res = await (dispatch as any)(loginAction(form));
      if (res?.success) {
        router.push(PRIVATE_PATH.HOME);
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">TV Show Explorer</h1>
          <p className="text-gray-600">Discover your next favorite show</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div>
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={() => {
                validator.current.showMessageFor("email");
                forceUpdate((n) => n + 1);
              }}
              placeholder="Enter your email"
              disabled={isLoading}
              className="text-gray-900"
            />
            <div className="text-red-500 text-sm mt-1">
              {validator.current.message("email", form.email, loginValidationRules.email)}
            </div>
          </div>

          {/* Password Input */}
          <div>
            <Input
              label="Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              onBlur={() => {
                validator.current.showMessageFor("password");
                forceUpdate((n) => n + 1);
              }}
              placeholder="Enter your password"
              disabled={isLoading}
              className="text-gray-900"
            />
            <div className="text-red-500 text-sm mt-1">
              {validator.current.message("password", form.password, loginValidationRules.password)}
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 text-lg font-semibold"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <Spinner size="sm" />
                <span>Signing in...</span>
              </div>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-gray-500 text-sm">New user?</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* Signup Link */}
        <Link
          href={PUBLIC_PATH.SIGNUP}
          className="block w-full text-center py-2.5 px-4 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          Create an account
        </Link>
      </Card>

      {/* Footer */}
      <p className="text-center text-gray-400 text-sm mt-6">
        © 2024 TV Show Explorer. All rights reserved.
      </p>
    </div>
  );
}
