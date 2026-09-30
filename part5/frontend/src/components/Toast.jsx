const Toast = ({ toast }) => {
  if (toast.message === null) {
    return null
  }

  return <div className={toast.type}>{toast.message}</div>
}

export default Toast
