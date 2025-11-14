const Minio = require("minio");
const minioConfig = require("../database/minio.config");

export const minioClient = new Minio.Client({
  endPoint: minioConfig.endPoint,
  port: minioConfig.port,
  useSSL: false,
  accessKey: minioConfig.accessKey,
  secretKey: minioConfig.secretKey,
  pathStyle: true,
  publicUrl: minioConfig.publicUrl,
  bucketName: minioConfig.bucketName,
});
