export const loginUser = (credentials) => {
  console.log("Mock API call received:", credentials);

  // Simulate a network delay
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (credentials.email === "test@example.com" && credentials.password === "password123") {
        // Mock a successful login response
        resolve({
          token: "mock-jwt-token-for-testing",
          user: { name: "Test User", email: "test@example.com" },
        });
      } else {
        // Mock an error response
        reject({ message: "Invalid email or password" });
      }
    }, 1000); // 1 second delay
  });
};
