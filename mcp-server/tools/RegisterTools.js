const tools = [
    {
        name: "read_file",
        description: "Read the contents of a text file stored on the server.",

        inputSchema: {
            type: "object",

            properties: {
                filename: {
                    type: "string",
                    description: "Name of the file inside the files folder",
                },
            },

            required: ["filename"],
        },
    },

    {
        name: "list_files",
        description:
            "List the files available in the server's files directory so the model can discover valid filenames before calling read_file.",

        inputSchema: {
            type: "object",
            properties: {},
        },
    },

    {
        name: "search_users",

        description:
            "Search users using filters like name, city, department, role, birth date and active status.",

        inputSchema: {
            type: "object",

            properties: {

                name: { type: "string" },
                email: { type: "string" },
                phone: { type: "string" },

                city: { type: "string" },
                country: { type: "string" },

                role: { type: "string" },
                department: { type: "string" },

                gender: { type: "string" },

                minBirthDate: { type: "string" },
                maxBirthDate: { type: "string" },

                minSalary: { type: "number" },
                maxSalary: { type: "number" },

                isActive: { type: "boolean" },

                page: { type: "number" },
                limit: { type: "number" },

                sortBy: { type: "string" },
                sortOrder: { type: "string" }
            },
        },
    },
    {
        name: "get_user",
        description: "Get a user by their unique identifier (id, email, or phone).",

        inputSchema: {
            type: "object",
            properties: {
                id: { type: "string" },
                email: { type: "string" },
                phone: { type: "string" }
            },
            oneOf: [
                { required: ["id"] },
                { required: ["email"] },
                { required: ["phone"] }
            ]
        }
    },
    {
        name: "create_user",
        description: `Create a new user in the database. 

DATABASE SCHEMA FIELDS (analyze what you have and provide):
- name (string, REQUIRED) - User's full name
- email (string, REQUIRED, unique) - User's email address
- gender (string, REQUIRED) - Must be one of: "Male", "Female", "Other"
- phone (string, optional) - Contact phone number
- birthDate (ISO date string, REQUIRED) - Birth date in ISO format (e.g., "2004-01-01" or as ISO 8601 string). If you have DD/MM/YYYY format like "01/01/2004", convert it to "2004-01-01" format.
- city (string, optional) - City name
- country (string, optional) - Country name
- role (string, optional) - One of: "admin", "manager", "employee", "user" (defaults to "user")
- department (string, optional) - Department name
- salary (number, optional) - Salary amount (defaults to 0)
- isActive (boolean, optional) - User active status (defaults to true)

ANALYSIS INSTRUCTIONS:
1. Review all available data from previous tool results , files, conversations, etc. and get the info if not available then ask the user for it.
2. Map available data to schema fields
3. If birth date is found in DD/MM/YYYY format, CONVERT it to YYYY-MM-DD format for the database
4. Include ALL fields that have values - do NOT leave them out
5. Do NOT invent data, only use what's actually available
6. This helps the database store complete user profiles.`,
        inputSchema: {
            type: "object",
            properties: {
                name: { type: "string" },
                email: { type: "string" },
                phone: { type: "string" },
                birthDate: { type: "string" },
                gender: { type: "string" },
                city: { type: "string" },
                country: { type: "string" },
                role: { type: "string" },
                department: { type: "string" },
                salary: { type: "number" },
                isActive: { type: "boolean", default: true }
            },
            required: ["name", "email", "gender", "birthDate"]
        }
    },
    {
        name:"delete_user",
        description: "Delete a user by their unique identifier (id, or email) if any other field is given then get the all the data which mathch the field and then ask the user which one to delete. and before deleting ask the user for confirmation.",
        inputSchema: {
            type: "object",
            properties: {
                id: { type: "string" },
                email: { type: "string" },
            },
            oneOf: [
                { required: ["id"] },
                { required: ["email"] },
            ]
        }
    }
];

export default tools;