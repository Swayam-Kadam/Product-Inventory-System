import User from "./schemas/user.schema.js";
import ApiError from "../../common/utils/ApiError.js";
import { MESSAGES } from "../../common/constants/messages.js";

const usersService = {
  async findByEmail(email) {
    return User.findOne({ email: email.toLowerCase() }).select("+password");
  },

  async findById(id) {
    return User.findById(id).select("-password");
  },

  async createUser({ name, email, password }) {
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      throw new ApiError(409, MESSAGES.EMAIL_EXISTS);
    }

    const user = await User.create({ name, email, password });
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };
  },
};

export default usersService;
