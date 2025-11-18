const fs = require('fs');
const multer = require('multer');

const uploadDestination = 'public/uploads/';

// Ensure the upload destination folder exists
if (!fs.existsSync(uploadDestination)) {
    try {
        fs.mkdirSync(uploadDestination, { recursive: true });
    } catch (err) {
        console.error('Error creating upload destination folder:', err);
    }
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDestination);
    },
    filename: function (req, file, cb) {
        let filetype = file.mimetype.split('/')[1];
        console.log({ filetype: file.mimetype });

        if (filetype === "vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
            req.fileType = "xlsx";
            filetype = "xlsx";
        } else if (filetype === "vnd.ms-excel") {
            req.fileType = "xls";
            filetype = "xls";
        } else if (filetype === "plain") {
            req.fileType = "txt";
            filetype = "txt";
        } else if (filetype === 'mpeg') {
            req.fileType = "mp3";
            filetype = "mp3";
        } else {
            req.fileType = filetype;
        }

        const fileName = file.originalname.split(".")[0];
        cb(null, `${fileName}.${filetype}`);
    }
});

/**
 * Middleware function for uploading documents using Multer.
 * File size limit: 500 MB
 */
const uploadDoc = multer({ storage: storage, limits: { fileSize: 500000000 } });

/**
 * Deletes a document from the filesystem.
 * @param {string} uploadedFilePath - The path to the uploaded file to be deleted.
 */
const deleteDocs = (uploadedFilePath) => {
    fs.access(uploadedFilePath, fs.constants.F_OK, (err) => {
        if (err) {
            console.error(`File does not exist: ${uploadedFilePath}`);
        } else {
            fs.unlink(uploadedFilePath, (err) => {
                if (err) {
                    console.error(`Error deleting file: ${err.message}`);
                } else {
                    console.log(`File deleted: ${uploadedFilePath}`);
                }
            });
        }
    });
};

module.exports = {
    uploadDoc,
    deleteDocs
};
