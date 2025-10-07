const parseQuery = () => {
  const modifiedQuery = {
    ...PARAMETER.query,
  };

  const {
    createdAt,
    startDate,
    endDate,
    firstName,
    lastName,
    role,
    status,
    search,
    ...filters
  } = modifiedQuery;

  let matchQuery = { ...filters };
  const now = new Date();

  const dateRanges = {
    lastDay: new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1)
    ),
    lastWeek: new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 7)
    ),
    lastMonth: new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, now.getUTCDate())
    ),
    last6Months: new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 6, now.getUTCDate())
    ),
    lastYear: new Date(
      Date.UTC(now.getUTCFullYear() - 1, now.getUTCMonth(), now.getUTCDate())
    ),
  };

  if (createdAt === "custom" && (startDate || endDate)) {
    matchQuery.createdAt = {};

    if (startDate) {
      const from = new Date(startDate);
      matchQuery.createdAt = { $gte: from.getTime() };
      if (!isNaN(from)) matchQuery.createdAt.$gte = from.getTime();
    }

    if (endDate) {
      const to = new Date(endDate);
      matchQuery.createdAt = { ...matchQuery.createdAt, $lte: to.getTime() };
      if (!isNaN(to)) matchQuery.createdAt.$lte = to.getTime();
    }
    // remove createdAt if both start and end are not valid
    if (Object.keys(matchQuery.createdAt).length === 0)
      delete matchQuery.createdAt;
  } else if (createdAt && dateRanges[createdAt]) {
    matchQuery.createdAt = { $gte: dateRanges[createdAt].getTime() };
  }

  if (firstName) {
    matchQuery.firstName = {
      $regex: firstName,
      $options: "i",
    };
  }

  if (lastName) {
    matchQuery.lastName = {
      $regex: lastName,
      $options: "i",
    };
  }

  if (role) {
    matchQuery.role = {
      $regex: role,
      $options: "i",
    };
  }

  if (status) {
    matchQuery.status = {
      $regex: status,
      $options: "i",
    };
  }

  if (search) {
    const searchCase = search.toLowerCase();

    matchQuery = {
      $or: [
        { email: { $regex: searchCase, $options: "i" } },
        { firstName: { $regex: searchCase, $options: "i" } },
        { lastName: { $regex: searchCase, $options: "i" } },
      ],
    };
  }

  return matchQuery;
};
