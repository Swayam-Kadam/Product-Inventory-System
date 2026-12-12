import jwt from "jsonwebtoken";
import config from "../../config/index.js";
import usersService from "../users/users.service.js";
import ApiError from "../../common/utils/ApiError.js";
import { MESSAGES } from "../../common/constants/messages.js";

const signToken = (userId) =>
  jwt.sign({ id: userId }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });

const authService = {
  async register(payload) {
    const user = await usersService.createUser(payload);
    const accessToken = signToken(user.id);
    return { accessToken, user };
  },

  async login({ email, password }) {
    const user = await usersService.findByEmail(email);
    if (!user) {
      throw new ApiError(401, MESSAGES.INVALID_CREDENTIALS);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new ApiError(401, MESSAGES.INVALID_CREDENTIALS);
    }

    const accessToken = signToken(user._id);
    return {
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    };
  },

  async me(userId) {
    const user = await usersService.findById(userId);
    if (!user) {
      throw new ApiError(401, MESSAGES.UNAUTHORIZED);
    }
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };
  },
};

export default authService;
