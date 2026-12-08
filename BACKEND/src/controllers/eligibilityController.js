import User from "../models/User.js";
import Scheme from "../models/Scheme.js";
import { evaluateEligibility } from "../services/eligibilityService.js";

// Check eligibility for all active schemes
export const checkEligibility = async (req, res) => {
  try {
    const { userId } = req.params;

    // Fetch user profile
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User profile not found",
      });
    }

    // Fetch all active schemes
    const schemes = await Scheme.find({ isActive: true });

    // Evaluate eligibility for every scheme
    const results = schemes.map((scheme) =>
      evaluateEligibility(user, scheme)
    );

    // Separate results by status
    const potentiallyEligible = results.filter(
      (result) => result.status === "Potentially Eligible"
    );

    const notMatching = results.filter(
      (result) => result.status === "Not Matching"
    );

    const moreInformationRequired = results.filter(
      (result) => result.status === "More Information Required"
    );

    return res.status(200).json({
      success: true,
      message: "Eligibility assessment completed",
      summary: {
        totalSchemes: results.length,
        potentiallyEligible: potentiallyEligible.length,
        notMatching: notMatching.length,
        moreInformationRequired: moreInformationRequired.length,
      },
      results,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Eligibility assessment failed",
      error: error.message,
    });
  }
};