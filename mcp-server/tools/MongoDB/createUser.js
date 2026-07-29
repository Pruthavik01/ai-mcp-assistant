import User from "../../config/schema.js";

export default async function createUser(args = {}) {
    const {
        name,
        email,
        phone,
        birthDate,
        gender,
        city,
        country,
        role,
        department,
        salary,
        isActive,
    } = args;

    if (!name || !email || !gender) {
        throw new Error(
            "name, email and gender are required."
        );
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
        return {
            message: "Email already used.",
        };
    }

    const user = await User.create({
        name,
        email: email.toLowerCase(),
        phone,
        birthDate,
        gender,
        city,
        country,
        role,
        department,
        salary,
        isActive,
    });

    return {
        message: "User created successfully.",
        user,
    };
}

