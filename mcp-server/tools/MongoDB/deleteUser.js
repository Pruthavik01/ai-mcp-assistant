import User from "../../config/schema.js";

export default async function deleteUser(args = {}) {
  const { id, email } = args;

  if (!id && !email) {
    throw new Error("Either id or email is required.");
  }

  const query = id ? { _id: id } : { email };

  const user = await User.findOneAndDelete(query);

  if (!user) {
    throw new Error("User not found.");
  }

  return {
    message: "User deleted successfully.",
    user,
  };
}