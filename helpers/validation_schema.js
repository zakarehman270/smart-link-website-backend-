const Joi = require("@hapi/joi");

const passwordPattern =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

const authSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().lowercase().required(),
  password: Joi.string()
    .pattern(passwordPattern)
    .required()
    .messages({
      "string.pattern.base":
        "Password must be at least 8 characters long, include one uppercase letter, one lowercase letter, one number, and one special character (!@#$%^&*).",
      "string.empty": "Password is required",
    }),
  role: Joi.string().valid("admin", "user").required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().required(),
  password: Joi.string().required(),
});

const emailCheckSchema = Joi.object({
  email: Joi.string().email().lowercase().required(),
});

module.exports = {
  authSchema,
  loginSchema,
  emailCheckSchema,
};
