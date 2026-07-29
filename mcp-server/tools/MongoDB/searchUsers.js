import User from "../../config/schema.js";

export default async function searchUsers(args = {}) {
  const {
    name,
    email,
    phone,
    city,
    country,
    role,
    department,
    gender,
    isActive,

    minBirthDate,
    maxBirthDate,

    minSalary,
    maxSalary,

    page = 1,
    limit = 10,

    sortBy = "createdAt",
    sortOrder = "desc",
  } = args;

  const query = {};

  // -----------------------------
  // String Filters
  // -----------------------------

  if (name) {
    query.name = { $regex: name, $options: "i" };
  }

  if (email) {
    query.email = { $regex: email, $options: "i" };
  }

  if (phone) {
    query.phone = { $regex: phone, $options: "i" };
  }

  if (city) {
    query.city = city;
  }

  if (country) {
    query.country = country;
  }

  if (role) {
    query.role = role;
  }

  if (department) {
    query.department = department;
  }

  if (gender) {
    query.gender = gender;
  }

  // -----------------------------
  // Boolean
  // -----------------------------

  if (typeof isActive === "boolean") {
    query.isActive = isActive;
  }

  // -----------------------------
  // Birth Date Filter
  // -----------------------------

  if (minBirthDate !== undefined || maxBirthDate !== undefined) {
    query.birthDate = {};

    if (minBirthDate !== undefined) {
      query.birthDate.$gte = new Date(minBirthDate);
    }

    if (maxBirthDate !== undefined) {
      query.birthDate.$lte = new Date(maxBirthDate);
    }
  }

  // -----------------------------
  // Salary Filter
  // -----------------------------

  if (minSalary !== undefined || maxSalary !== undefined) {
    query.salary = {};

    if (minSalary !== undefined) {
      query.salary.$gte = minSalary;
    }

    if (maxSalary !== undefined) {
      query.salary.$lte = maxSalary;
    }
  }

  // -----------------------------
  // Pagination
  // -----------------------------

  const pageNumber = Math.max(Number(page), 1);
  const pageLimit = Math.max(Number(limit), 1);

  const skip = (pageNumber - 1) * pageLimit;

  // -----------------------------
  // Sorting
  // -----------------------------

  const sort = {
    [sortBy]: sortOrder === "asc" ? 1 : -1,
  };

  // -----------------------------
  // Query Database
  // -----------------------------

  const users = await User.find(query)
    .sort(sort)
    .skip(skip)
    .limit(pageLimit);

  const totalUsers = await User.countDocuments(query);

  // -----------------------------
  // Return Result
  // -----------------------------

  return {
    success: true,

    filtersApplied: query,

    pagination: {
      page: pageNumber,
      limit: pageLimit,
      totalUsers,
      totalPages: Math.ceil(totalUsers / pageLimit),
    },

    users,
  };
}