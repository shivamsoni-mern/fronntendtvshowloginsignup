import SimpleReactValidator from "simple-react-validator";

export const createAuthValidator = () =>
  new SimpleReactValidator({
    validators: {
      strongPassword: {
        message: "Password must be at least 6 characters.",
        rule: (val: string) => val && val.length >= 6,
      },
    },
  });

export const loginValidationRules = {
  email: "required|email",
  password: "required|min:6",
};

export const signupValidationRules = {
  name: "required|min:2",
  email: "required|email",
  password: "required|min:6",
  confirmPassword: "required|min:6",
};
