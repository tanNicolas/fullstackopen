import { Alert } from '@mui/material'

const Toast = ({ toast }) => {
  if (toast.message === null) {
    return null
  }

  return (
    <Alert style={{ marginTop: 20, marginBottom: 20 }} severity={toast.type}>
      {toast.message}
    </Alert>
  )
}

export default Toast
