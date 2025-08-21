import AWS from 'aws-sdk'
import { PutObjectCommand, S3 } from '@aws-sdk/client-s3'
import { createWriteStream } from 'fs';
import { Readable } from 'stream';
import { pipeline } from 'stream/promises';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Bucket = 'pdf-chat01';

let s3: S3;

try {
  AWS.config.update({
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    }
  });

  s3 = new S3({
    region: 'ap-southeast-1'
  });
} catch (error) {
  console.log(error);
}

export async function getUploadUrl(fileName: string, fileType: string) {
  const fileKey = `uploads/${Date.now().toString()}/${fileName.replaceAll(' ', '-')}`;
  const command = new PutObjectCommand({
    Bucket: s3Bucket,
    Key: fileKey,
    ContentType: fileType,
  });
  const url = await getSignedUrl(s3, command, {
    expiresIn: 3600
  });

  return {
    fileKey,
    url
  };
}

export async function uploadToS3(file: File) {
  try {
    const fileKey = `uploads/${Date.now().toString()}/${file.name.replaceAll(' ', '-')}`;
    await s3.putObject({
      Key: fileKey,
      Bucket: s3Bucket,
      Body: file,
    });

    return Promise.resolve({
      fileKey,
      fileName: file.name
    });
  } catch (error) {
    console.log('Failed to upload');
    console.log(error);
  }
}

export function getS3Url(fileKey: string) {
  const url = `https://${s3Bucket}.s3.ap-southeast-1.amazonaws.com/${fileKey}`;
  return url;
}

export async function download(fileKey: string) {
  return new Promise<string>(async (rs, rj) => {
    console.log('Vao day...');
    try {
      const obj = await s3.getObject({
        Key: fileKey,
        Bucket: s3Bucket,

      });

      const fileName = `/tmp/pending_${Date.now()}.pdf`;
      if (obj.Body instanceof Readable) {
        const writeStream = createWriteStream(fileName);
        await pipeline(obj.Body, writeStream);

        return rs(fileName);
      }
    } catch(e) {
      console.log(e);
      return rj(null);
    }
  });
}