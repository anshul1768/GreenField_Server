
import { ApiError } from "../utils/ApiError.js";
import { tokenDecoder } from "../utils/tokenGenerator.js";
import Admin from "../../database/models/admin.model.js";

const adminAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      throw new ApiError(401, "Token missing");
    }

    const result = await tokenDecoder(token);
    console.log(result);
    if (!result) {
      throw new ApiError(401, "Unauthorized User");
    }

    // Check whether admin still exists in database
    const adminData = await Admin.findById(result.id);

    if (!adminData) {
      throw new ApiError(401, "Admin account no longer exists");
    }

    // Check admin role
    if (adminData.role !== "admin") {
      throw new ApiError(403, "Access denied");
    }

    req.admin = adminData;

    next();

  } catch (error) {
    next(error);
  }
};

export { adminAuth };
