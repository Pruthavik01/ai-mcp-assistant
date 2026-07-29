import dotenv from "dotenv";
import connectDB from "./mcp-server/db.js";
import User from "./mcp-server/config/schema.js"; // Adjust the path if needed

dotenv.config();

const sampleUsers = [
  {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "9876543210",
    birthDate: new Date("1998-06-15"),
    gender: "Male",
    city: "New York",
    country: "USA",
    role: "employee",
    department: "Engineering",
    salary: 70000,
    isActive: true,
  },
  {
    name: "Emma Watson",
    email: "emma.watson@example.com",
    phone: "9876543211",
    birthDate: new Date("1996-03-22"),
    gender: "Female",
    city: "London",
    country: "UK",
    role: "manager",
    department: "HR",
    salary: 90000,
    isActive: true,
  },
  {
    name: "Michael Johnson",
    email: "michael.johnson@example.com",
    phone: "9876543212",
    birthDate: new Date("1991-11-10"),
    gender: "Male",
    city: "Chicago",
    country: "USA",
    role: "employee",
    department: "Finance",
    salary: 65000,
    isActive: true,
  },
  {
    name: "Sophia Brown",
    email: "sophia.brown@example.com",
    phone: "9876543213",
    birthDate: new Date("1999-07-05"),
    gender: "Female",
    city: "Toronto",
    country: "Canada",
    role: "employee",
    department: "Marketing",
    salary: 60000,
    isActive: false,
  },
  {
    name: "David Wilson",
    email: "david.wilson@example.com",
    phone: "9876543214",
    birthDate: new Date("1986-12-30"),
    gender: "Male",
    city: "Sydney",
    country: "Australia",
    role: "admin",
    department: "Management",
    salary: 120000,
    isActive: true,
  },
  {
    name: "Olivia Taylor",
    email: "olivia.taylor@example.com",
    phone: "9876543215",
    birthDate: new Date("2000-08-18"),
    gender: "Female",
    city: "Melbourne",
    country: "Australia",
    role: "employee",
    department: "Sales",
    salary: 58000,
    isActive: true,
  },
  {
    name: "James Anderson",
    email: "james.anderson@example.com",
    phone: "9876543216",
    birthDate: new Date("1994-04-25"),
    gender: "Male",
    city: "San Francisco",
    country: "USA",
    role: "manager",
    department: "Engineering",
    salary: 105000,
    isActive: true,
  },
  {
    name: "Ava Martinez",
    email: "ava.martinez@example.com",
    phone: "9876543217",
    birthDate: new Date("1997-09-12"),
    gender: "Female",
    city: "Madrid",
    country: "Spain",
    role: "employee",
    department: "Support",
    salary: 52000,
    isActive: false,
  },
  {
    name: "William Thomas",
    email: "william.thomas@example.com",
    phone: "9876543218",
    birthDate: new Date("1981-02-07"),
    gender: "Male",
    city: "Berlin",
    country: "Germany",
    role: "employee",
    department: "Operations",
    salary: 75000,
    isActive: true,
  },
  {
    name: "Mia Harris",
    email: "mia.harris@example.com",
    phone: "9876543219",
    birthDate: new Date("1995-05-20"),
    gender: "Female",
    city: "Paris",
    country: "France",
    role: "user",
    department: "Customer Success",
    salary: 50000,
    isActive: true,
  },
];

const seedUsers = async () => {
  try {
    await connectDB();

    // Optional: Remove existing users
    await User.deleteMany({});

    // Insert sample users
    await User.insertMany(sampleUsers);

    console.log("✅ 10 sample users inserted successfully!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding users:", error);
    process.exit(1);
  }
};

seedUsers();