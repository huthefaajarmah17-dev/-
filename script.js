// Global functions
function logout() {
  localStorage.removeItem("userType")
  localStorage.removeItem("currentStudent")
  localStorage.removeItem("viewingStudent")
  window.location.href = "index.html"
}

// Initialize app data if not exists
function initializeApp() {
  if (!localStorage.getItem("students")) {
    localStorage.setItem("students", JSON.stringify([]))
  }
}

// Call initialization
initializeApp()
