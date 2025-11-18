let csv = require("csv-parser");
let fs = require("fs");



/**
 * Converts JSON (array of objects) into CSV string
 * Handles nested arrays and objects by converting them into comma-separated strings.
 * @param {Array} data - Array of objects to be converted
 * @returns {string} - CSV string
 */
export const jsonToCsv = (data) => {
  if (!data || data.length === 0) return "";

  const headers = Object.keys(data[0]);

  const formatValue = (value) => {
    if (Array.isArray(value)) {
      // Convert array to comma-separated string
      return value.join(", ");
    } else if (typeof value === "object" && value !== null) {
      // Convert object values to comma-separated string (key: value)
      return Object.values(value).join(", ");
    } else {
      return value ?? "";
    }
  };

  const rows = data.map((row) =>
    headers.map((header) => JSON.stringify(formatValue(row[header]))).join(",")
  );

  rows.unshift(headers.join(",")); // Add headers at top
  return rows.join("\r\n");
};




/**
 * Converts CSV file into JSON (array of objects)
 * @param {string} filePath - Path to CSV file
 * @returns {Promise<Array>} - Promise resolving to parsed JSON
 */
export const csvToJson = async (filePath) => {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", () => resolve(results))
      .on("error", (err) => reject(err));
  });
};



export const constHandleReturnCsv = async ({ file_name, data, res }) => {
  try {
    if (!data || !Array.isArray(data) || data.length === 0) {
      // res.appendHeader("Content-Type", "text/csv");
      // return errorResponse(
      //   res,
      //   "Bad Request",
      //   "No valid records found to proceed with the export operation.",
      //   StatusCodes.BAD_REQUEST
      // );

      // add some dummy data like add message
      data = [
        {
          ID: "N/A",
          Name: "No Data Available",
          Status: "No Records",
          Message: "There are currently no records available for export.",
          CreatedAt: new Date().toISOString(),
          UpdatedAt: new Date().toISOString()
        }
      ];
    }

    // Convert JSON to CSV
    const csvReport = await jsonToCsv(data);

    // Build filename → insurancePremium_<length>_<DDMMYYYY>.csv
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const yyyy = today.getFullYear();
    const formattedDate = `${dd}${mm}${yyyy}`;
    const fileName = `${file_name}_${data.length}_${formattedDate}.csv`;

    // Send file as download response
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
    return res.send(csvReport);
  } catch (error) {
    throw error;
  }
};
