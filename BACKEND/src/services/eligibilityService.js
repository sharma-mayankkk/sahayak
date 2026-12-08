const normalize = (value) =>
  String(value).trim().toLowerCase();

const checkArrayCondition = (userValue, allowedValues, fieldName) => {
  if (!allowedValues || allowedValues.length === 0) {
    return {
      status: "MATCH",
      reason: "No restriction applies.",
    };
  }

  if (userValue === undefined || userValue === null || userValue === "") {
    return {
      status: "UNKNOWN",
      reason: `${fieldName} information is missing.`,
    };
  }

  const isMatch = allowedValues.some(
    (value) => normalize(value) === normalize(userValue)
  );

  return {
    status: isMatch ? "MATCH" : "MISMATCH",
    reason: isMatch
      ? `${fieldName} matches the requirement.`
      : `${fieldName} does not match the requirement.`,
  };
};

const checkNumberCondition = (
  userValue,
  minimum,
  maximum,
  fieldName
) => {
  if (userValue === undefined || userValue === null || userValue === "") {
    return {
      status: "UNKNOWN",
      reason: `${fieldName} information is missing.`,
    };
  }

  const value = Number(userValue);

  if (!Number.isFinite(value)) {
    return {
      status: "UNKNOWN",
      reason: `${fieldName} is invalid.`,
    };
  }

  if (minimum !== null && minimum !== undefined && value < minimum) {
    return {
      status: "MISMATCH",
      reason: `${fieldName} must be at least ${minimum}.`,
    };
  }

  if (maximum !== null && maximum !== undefined && value > maximum) {
    return {
      status: "MISMATCH",
      reason: `${fieldName} must not exceed ${maximum}.`,
    };
  }

  return {
    status: "MATCH",
    reason: `${fieldName} satisfies the requirement.`,
  };
};

export const evaluateEligibility = (user, scheme) => {
  const eligibility = scheme.eligibility || {};
  const checks = [];

  // Age
  checks.push({
    field: "Age",
    ...checkNumberCondition(
      user.age,
      eligibility.minAge,
      eligibility.maxAge,
      "Age"
    ),
  });

  // Gender
  if (eligibility.gender && eligibility.gender !== "All") {
    checks.push({
      field: "Gender",
      ...checkArrayCondition(
        user.gender,
        [eligibility.gender],
        "Gender"
      ),
    });
  }

  // Category
  checks.push({
    field: "Category",
    ...checkArrayCondition(
      user.category,
      eligibility.categories,
      "Category"
    ),
  });

  // Occupation
  checks.push({
    field: "Occupation",
    ...checkArrayCondition(
      user.occupation,
      eligibility.occupations,
      "Occupation"
    ),
  });

  // Annual income
  if (
    eligibility.incomeLimit !== null &&
    eligibility.incomeLimit !== undefined
  ) {
    checks.push({
      field: "Annual Income",
      ...checkNumberCondition(
        user.annualIncome,
        0,
        eligibility.incomeLimit,
        "Annual income"
      ),
    });
  }

  // State
  if (
    scheme.state &&
    normalize(scheme.state) !== "all india"
  ) {
    checks.push({
      field: "State",
      ...checkArrayCondition(
        user.state,
        [scheme.state],
        "State"
      ),
    });
  }

  // Additional criteria
  if (eligibility.additionalCriteria?.length > 0) {
    checks.push({
      field: "Additional Criteria",
      status: "UNKNOWN",
      reason: "Additional scheme conditions require manual verification.",
    });
  }

  // Overall result
  const hasMismatch = checks.some(
    (check) => check.status === "MISMATCH"
  );

  const hasUnknown = checks.some(
    (check) => check.status === "UNKNOWN"
  );

  let status = "Potentially Eligible";

  if (hasMismatch) {
    status = "Not Matching";
  } else if (hasUnknown) {
    status = "More Information Required";
  }

  return {
    schemeId: scheme._id,
    schemeName: scheme.name,
    category: scheme.category,
    status,
    checks,
  };
};