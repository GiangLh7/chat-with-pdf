'use client';

import { useMutation } from '@tanstack/react-query'
import { Inbox, Loader2 } from 'lucide-react';
import React, { useState } from 'react'
import axios from 'axios'
import { useDropzone } from 'react-dropzone'
import { Progress } from './progress';
import { useRouter } from 'next/navigation';

type Props = {
  input?: string
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const FileUpload = ({  }: Props) => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: async ({ fileKey, fileName }: {fileKey: string; fileName: string}) => {
      const response = await axios.post(`/api/create-chat`, {
        fileKey,
        fileName
      });

      return response.data;
    }
  });

  const { getInputProps, getRootProps } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    onDrop: async (acceptedFiles) => {
      const [file] = acceptedFiles;

      if (file.size > MAX_FILE_SIZE) {
        alert('Please upload a smaller file');
        return;
      }

      try {
        setIsUploading(true);
        const res = await axios.post('/api/file-upload', {
          fileName: file.name,
          fileType: file.type
        });
        const { url, fileKey } = res.data;
        const data = await axios.put(url, file, {
          headers: {
            'Content-Type': file.type
          },
          onUploadProgress: (evt) => {
            setProgress((evt.progress ?? 0) * 100);
          },
        }) as  {fileKey: string; fileName: string};
        console.log(data);
        mutate({
          fileKey,
          fileName: file.name
        }, {
          onSuccess: (data) => {
            router.replace(`/chat/${data.chatId}`);
          },
          onError: (error) => {
            console.log(error);
          }
        });
      } catch (error) {
        console.log(error);
      } finally {
        setIsUploading(false);
      }
    },
  });
  return (
    <div className='p-2 bg-white dark:bg-gray-700 rounded-xl w-full'>
      <div {...getRootProps()} className=' rounded-xl border-dashed border-2 cursor-pointer bg-gray-50 dark:bg-gray-600 py-8 flex flex-col justify-center items-center'>
        <input {...getInputProps()} />
        { (isUploading || isPending) ? (
          <>
            { isUploading ? (
              <Progress value={progress} className='w-full h-6' />
            ) : (
              <Loader2 className='h-10 w-10 text-blue-500 animate-spin' />
            ) }
          </>
        ) : (
          <>
            <Inbox className='w-10 h-10 text-blue-500' />
            <p className='mt-2 text-sm text-slate-400'>Drop PDF Here</p>
          </>
        )}
      </div>
    </div>
  )
}

export default FileUpload;