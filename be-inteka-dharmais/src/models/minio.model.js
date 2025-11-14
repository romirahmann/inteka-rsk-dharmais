const { minioClient } = require("../services/minio.service");

const bucketExists = async (param) => await minioClient.bucketExists(param);
const fileExist = async (filePath) =>
  await minioClient.statObject(bucketName, filePath);
const createBucket = async (newBucketName) =>
  await minioClient.makeBucket(newBucketName, "us-east-1");

const uploadFile = async (file) =>
  await minioClient.putObject(bucketName, file.fileName, file.fileBuffer);

const downloadFile = async (fileName) =>
  await minioClient.fGetObject(bucketName, fileName);

const deleteFile = async (filePath) =>
  await minioClient.removeObject(bucketName, filePath);

const fileExists = async (fileName) =>
  await minioClient.statObject(bucketName, fileName);

const getFileStream = async (filePath) => {
  const fileStream = await minioClient.getObject(bucketName, filePath);
  return fileStream;
};

const uploadFilesWithFolders = async (filePath, fileBuffer) => {
  return await minioClient.putObject(bucketName, filePath, fileBuffer);
};
module.exports = {
  createBucket,
  bucketExists,
  uploadFile,
  downloadFile,
  deleteFile,
  fileExists,
  uploadFilesWithFolders,
  fileExist,
  getFileStream,
};
