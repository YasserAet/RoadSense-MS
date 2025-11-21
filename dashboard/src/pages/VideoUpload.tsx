import { useState, useCallback } from 'react'
import {
  Box,
  Paper,
  Typography,
  Button,
  List,
  ListItem,
  ListItemText,
  LinearProgress,
  Alert,
  Chip,
} from '@mui/material'
import { CloudUpload, CheckCircle, Error as ErrorIcon } from '@mui/icons-material'
import { useDropzone } from 'react-dropzone'
import { useVideoUpload } from '@/hooks/useAPI'
import { FILE_UPLOAD_CONFIG } from '@/config'
import type { UploadFile } from '@/types'

export default function VideoUpload() {
  const [uploads, setUploads] = useState<UploadFile[]>([])
  const videoUpload = useVideoUpload()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newUploads: UploadFile[] = acceptedFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      progress: 0,
      status: 'pending',
    }))

    setUploads(prev => [...prev, ...newUploads])

    // Upload each file
    acceptedFiles.forEach((file, index) => {
      const uploadId = newUploads[index].id

      videoUpload.mutate(
        {
          file,
          onProgress: progress => {
            setUploads(prev =>
              prev.map(u =>
                u.id === uploadId
                  ? { ...u, progress, status: progress === 100 ? 'processing' : 'uploading' }
                  : u
              )
            )
          },
        },
        {
          onSuccess: () => {
            setUploads(prev =>
              prev.map(u =>
                u.id === uploadId
                  ? { ...u, status: 'completed', progress: 100, uploadedAt: new Date().toISOString() }
                  : u
              )
            )
          },
          onError: error => {
            setUploads(prev =>
              prev.map(u =>
                u.id === uploadId
                  ? {
                      ...u,
                      status: 'error',
                      errorMessage: (error as any).message || 'Upload failed',
                    }
                  : u
              )
            )
          },
        }
      )
    })
  }, [videoUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'video/mp4': ['.mp4'],
      'video/avi': ['.avi'],
      'video/x-msvideo': ['.avi'],
    },
    maxSize: FILE_UPLOAD_CONFIG.maxSizeMB * 1024 * 1024,
    multiple: true,
  })

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  const getStatusIcon = (status: UploadFile['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle color="success" />
      case 'error':
        return <ErrorIcon color="error" />
      default:
        return null
    }
  }

  const getStatusColor = (status: UploadFile['status']) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'error':
        return 'error'
      case 'processing':
        return 'info'
      case 'uploading':
        return 'primary'
      default:
        return 'default'
    }
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Upload Videos
      </Typography>

      <Paper sx={{ p: 4, mb: 3, textAlign: 'center' }}>
        <div
          {...getRootProps()}
          style={{
            border: '2px dashed #ccc',
            borderRadius: '8px',
            padding: '40px',
            cursor: 'pointer',
            backgroundColor: isDragActive ? '#f0f0f0' : 'transparent',
            transition: 'background-color 0.3s',
          }}
        >
          <input {...getInputProps()} />
          <CloudUpload sx={{ fontSize: 64, color: '#1976d2', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            {isDragActive ? 'Drop files here...' : 'Drag and drop video files here'}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            or
          </Typography>
          <Button variant="contained" sx={{ mt: 2 }}>
            Select Files
          </Button>
          <Typography variant="caption" display="block" sx={{ mt: 2 }} color="text.secondary">
            Accepted formats: MP4, AVI (Max size: {FILE_UPLOAD_CONFIG.maxSizeMB / 1024} GB)
          </Typography>
        </div>
      </Paper>

      {uploads.length > 0 && (
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Upload Queue
          </Typography>
          <List>
            {uploads.map(upload => (
              <ListItem
                key={upload.id}
                sx={{
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  mb: 1,
                  flexDirection: 'column',
                  alignItems: 'stretch',
                }}
              >
                <Box display="flex" justifyContent="space-between" width="100%" mb={1}>
                  <ListItemText
                    primary={upload.name}
                    secondary={formatFileSize(upload.size)}
                  />
                  <Box display="flex" alignItems="center" gap={1}>
                    <Chip
                      label={upload.status}
                      color={getStatusColor(upload.status) as any}
                      size="small"
                    />
                    {getStatusIcon(upload.status)}
                  </Box>
                </Box>
                {(upload.status === 'uploading' || upload.status === 'processing') && (
                  <Box width="100%">
                    <LinearProgress variant="determinate" value={upload.progress} />
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                      {upload.progress}%
                    </Typography>
                  </Box>
                )}
                {upload.status === 'error' && (
                  <Alert severity="error" sx={{ mt: 1 }}>
                    {upload.errorMessage}
                  </Alert>
                )}
                {upload.status === 'completed' && upload.uploadedAt && (
                  <Typography variant="caption" color="text.secondary">
                    Uploaded at {new Date(upload.uploadedAt).toLocaleString()}
                  </Typography>
                )}
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  )
}
