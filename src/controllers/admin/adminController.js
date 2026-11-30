import { ApiResponse } from "../../utils/ApiResponse.js";
import { ApiError } from "../../utils/ApiError.js";
import admin from "../../../database/models/admin.model.js";
import { hashPassword, passwordCompare } from "../../utils/hashFunction.js";

import { tokenGenerator, tokenDecoder } from "../../utils/tokenGenerator.js";
import Property from "../../../database/models/property.model.js";
import Lead from "../../../database/models/leads.model.js";
const register = async (req, res) => {
  let { email, password } = req.body;

  if (!email.trim() || !password.trim()) {
    throw new ApiError(400, "Please enter email and password");
  }
  email = email.trim();
  password = password.trim();
  const admin_email = await admin.findOne({ email });

  if (admin_email) {
    throw new ApiError(409, "email already exists");
  }
  const plainPassword = password;
  const passwordHash = await hashPassword(plainPassword);
  const new_Admin = await admin.create({
    email,
    passwordHash,
  });

  const data = {
    email: new_Admin.email,
    password: password,
  };
  return res
    .status(201)
    .json(new ApiResponse(201, "Admin created successfully", data));
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const isproduction = process.env.ENV ? true : false;
  if (!email.trim() || !password.trim()) {
    throw new ApiError(400, "Please enter email and password");
  }

  const Admin = await admin.findOne({ email });

  if (!Admin) {
    throw new ApiError(404, "Email not found Please register first");
  }
  const hashedPassword = Admin.passwordHash;

  const isPasswordCorrect = await passwordCompare(hashedPassword, password);
  console.log(isPasswordCorrect);
  if (!isPasswordCorrect) {
    throw new ApiError(401, "Wrong password");
  }

  const token = await tokenGenerator(email, password, Admin._id);
  if (!token) {
    throw new ApiError(500, "Internal Server Error");
  }
  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: isproduction,
    sameSite: isproduction ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
  });
  return res
    .status(200)
    .json(new ApiResponse(200, "User LoggedIn successfully"));
};

const getCurrentAdmin = async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, "Admin authenticated successfully", {
      admin: req.admin,
    }),
  );
};

const dashboardDetails = async (req, res) => {
  try {
    const leads = await Lead.find()
      .populate("projectInterested", "propertyName")
      .sort({ createdAt: -1 })
      .limit(5);

    if (!leads) {
      leads = 0;
    }
    const totalProperties = await Property.countDocuments();

    const totalLeads = await Lead.countDocuments();

    const pendingLeads = await Lead.countDocuments({
      status: {
        $in: ["new"],
      },
    });

    const visitedCustomers = await Lead.countDocuments({
      status: {
        $in: ["visited"],
      },
    });

    const responseObject = {
      pendingLeads,
      totalLeads,
      totalProperties,
      visitedCustomers,
      leads,
    };

    res
      .status(200)
      .json(new ApiResponse(200, "data fetched successfully", responseObject));
  } catch (error) {
    throw new ApiError(500, "Internal Server Error");
  }
};

export { register, login, getCurrentAdmin, dashboardDetails };
