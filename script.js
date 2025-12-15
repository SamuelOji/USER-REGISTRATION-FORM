// Helper function to handle cancel
function isCancelled(input) {
  return input === null; // prompt returns null if Cancel is clicked
}

// Full Name Validation
let fullName;
while (true) {
  fullName = prompt("Enter your full name (at least 2 words):");
  if (isCancelled(fullName)) {
    alert("Registration cancelled.");
    throw "User cancelled"; // stops execution
  }
  let words = fullName
    .trim()
    .split(" ")
    .filter((word) => word !== "");
  if (words.length >= 2) break; // valid input
  alert("Please enter at least two words for your full name.");
}

// Email Validation
let email;
while (true) {
  email = prompt("Enter your email address:");
  if (isCancelled(email)) {
    alert("Registration cancelled.");
    throw "User cancelled";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailPattern.test(email)) break; // valid input
  alert("Please enter a valid email address.");
}

// Password Validation
let password; // Declare 'password' outside the loop so it's accessible later
while (true) {
  password = prompt(
    "Enter your password (8+ chars, 1 uppercase, 1 number, 1 special):"
  );

  if (isCancelled(password)) {
    alert("Registration cancelled.");
    throw "User cancelled";
  }

  // RegEx:
  // ^               - Start of string
  // (?=.*[A-Z])     - Lookahead: Must contain at least one uppercase letter (A-Z)
  // (?=.*\d)        - Lookahead: Must contain at least one digit (0-9)
  // (?=.*[^A-Za-z0-9]) - Lookahead: Must contain at least one character that is NOT a letter or a number (i.e., a special character)
  // .{8,}           - Must be 8 or more characters in total length
  // $               - End of string
  const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  // Check for an empty string before testing the pattern
  if (password.trim() === "") {
    alert("Password cannot be empty. Please try again.");
    continue;
  }

  if (passwordPattern.test(password)) {
    break; // Valid password, exit the loop
  }

  alert(
    "Password failed security requirements. It must be:\n" +
      "• At least 8 characters long\n" +
      "• Contain 1 uppercase letter\n" +
      "• Contain 1 number\n" +
      "• Contain 1 special character (e.g., !, @, #)"
  );
}

// Confirm Password Validation
let confirmPassword; // Declare confirmPassword outside the loop
while (true) {
  confirmPassword = prompt("Confirm your password:");

  if (isCancelled(confirmPassword)) {
    alert("Registration cancelled.");
    throw "User cancelled";
  }

  if (confirmPassword === password) {
    break; // Passwords match, exit the loop
  }

  alert("Passwords do not match. Please try again.");
}

// At this point, the password is valid and confirmed.
console.log("Password set successfully!");

// Confirm Password
while (true) {
  let confirmPassword = prompt("Confirm your password:");
  if (isCancelled(confirmPassword)) {
    alert("Registration cancelled.");
    throw "User cancelled";
  }
  if (confirmPassword === password) break;
  alert("Passwords do not match. Please try again.");
}

// Age Validation
let age;
while (true) {
  age = prompt("Enter your age (18+):");
  if (isCancelled(age)) {
    alert("Registration cancelled.");
    throw "User cancelled";
  }
  age = Number(age);
  if (!isNaN(age) && age >= 18) break;
  alert("You must be at least 18 years old.");
}

// Success Message
alert("🎉 Registration successful!");
console.log("User Registered:", { fullName, email, age });
