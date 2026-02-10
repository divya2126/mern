const Joi = require("joi");

const registerSchema = Joi.object({
  name: Joi.string().min(3).required(),

  email: Joi.string().email().required(),

  password: Joi.string()
    .min(8)
    .regex(/^(?=.*[A-Z])(?=.*[0-9])/)
    .required()
    .messages({
      "string.pattern.base":
        "Password must contain at least one capital letter and one number"
    })
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

module.exports = { registerSchema, loginSchema };
