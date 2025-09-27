


const User = require("../Modals/User");
const createError = require("http-errors")
const jwtHelper = require("../helpers/jwt_helper");
const { authSchema } = require("../helpers/validation_schema");

const AuthController = {
  signup: async (req, res, next) => {
    try {

      const { username, email, password, role } = await authSchema.validateAsync(
        req.body,
        { abortEarly: false }
      );

      const existingUser = await User.findOne({ email });
      if (existingUser) throw createError.Conflict("Email already registered");

      const user = new User({ username, email, password, role });
      await user.save();

      res.status(201).json({
        success: true,
        message: "User created successfully",
        user: { id: user.id, username: user.username, email: user.email },
      });
    } catch (err) {
      if (err.isJoi) {
        // ✅ If Joi validation fails
        return next(createError.BadRequest(err.message));
      }
      next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) throw createError.NotFound("User not found");

      const isMatch = await user.isValidPassword(password);
      if (!isMatch) throw createError.Unauthorized("Invalid credentials");

      const accessToken = await jwtHelper.signAccessToken(user);
      const refreshToken = await jwtHelper.signRefreshToken(user.id);

      res.json({
        success: true,
        token: accessToken,
        refreshToken,
        user: { id: user.id, username: user.username, role: user.role },
      });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = AuthController;
