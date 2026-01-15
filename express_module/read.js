const fs = require("fs");
const path = require("path");

const readFileData = () => {
  return new Promise((resolve, reject) => {
    const filePath = path.join(__dirname, "Data.txt");

    fs.readFile(filePath, "utf-8", (err, data) => {
      if (err) {
        reject("Error reading file or file does not exist");
      } else {
        resolve(data);
      }
    });
  });
};

module.exports = readFileData;
