/**
 * dynamicQueryObjectConstruct - Constructs a dynamic query object based on provided parameters.
 * @param {*} name : file name
 * @param {*} fileSize : file size
 * @param {*} fileType : file type
 * @param {*} uploadedBy : uploaded by
 * @param {*} period : time period (e.g., 'lastDay', 'lastWeek', 'custom')
 * @param {*} startDate : start date for custom period
 * @param {*} endDate : end date for custom period
 * @param {*} id : ID
 * @returns 
 */
const dynamicQueryObjectConstruct = (
  name = "",
  fileSize = "",
  fileType = "",
  uploadedBy = "",
  period = "",
  startDate = "",
  endDate = "",
  id = "",
) => {

  let query = {};

  query.id = id;

  if (name) {
    query.name = name;
  }

  if (fileType) {
    query.fileType = fileType;
  }

  if (fileSize) {
    query.fileSize = fileSize;
  }

  if (uploadedBy) {
    query.uploadedBy = uploadedBy;
  }

  if (period === "custom" && (startDate || endDate)) {
    if (startDate) {
      query.startDate = startDate;
    }

    if (endDate) {
      query.endDate = endDate;
    }
  } else if (period) {
    query.createdAt = period;
  }

  return query;
};
