import { Alert } from '@mui/material'
import React from 'react'

export default function CustomError({error,setError,type}) {
  return (
    <div>
        {/* Display an error message if one exists */}
        {/* type=success/warning,error */}
      {error && (
        <Alert severity={type} onClose={() => setError("")} >
          {error}
        </Alert>
      )}

        
    </div>
  )
}
