import mongoose from "mongoose";
import User from "../../config/schema.js";

export default async function getUser(args = {}) {
  const { id, email, phone } = args;

  // At least one unique identifier is required
  if (!id && !email && !phone) {
    throw new Error(
      "Please provide one of the following: id, email, or phone."
    );
  }

  let user = null;

  // Search by MongoDB ObjectId
  if (id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid MongoDB ObjectId.");
    }

    user = await User.findById(id);
  }

  // Search by Email
  else if (email) {
    user = await User.findOne({
      email: email.toLowerCase(),
    });
  }

  // Search by Phone
  else if (phone) {
    user = await User.findOne({
      phone,
    });
  }

  // User not found
  if (!user) {
    return {
      success: false,
      message: "User not found.",
      user: null,
    };
  }

  return {
    success: true,
    message: "User found successfully.",
    user,
  };
}