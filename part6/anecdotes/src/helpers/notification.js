const showNotification = (change, message) => {
  change(true, message)
  setTimeout(() => change(false, ''), 3000)
}

export default showNotification
