

const NAME_RE = /^(?=.{1,50}$)[A-Za-z]+(?: [A-Za-z]+)*$/; // up to 50 chars, letters and single spaces
const USER_PASS_RE = /^[A-Za-z0-9!@#$%^&*()_+\-=[\]{};':",.<>/?`~|\\]+$/; // no spaces
const GMAIL_RE = /^[A-Za-z0-9._%+-]+@gmail\.com$/i; // gmail only
const PHONE_E164_RE = /^\+[1-9]\d{7,14}$/; // E.164-ish (8–15 digits total)


export function validateName(v) {
if (!v) return "Name is required";
if (!NAME_RE.test(v)) return "Name must contain only alphabets and spaces";
return "";
}


export function validateUsername(v) {
if (!v) return "Username is required";
if (!USER_PASS_RE.test(v)) return "Username can contain letters, numbers, and special characters (no spaces)";
return "";
}


export function validatePassword(v, username) {
if (!v) return "Password is required";
if (!USER_PASS_RE.test(v)) return "Password can contain letters, numbers, and special characters (no spaces)";
if (username && v === username) return "Password must not be the same as username";
return "";
}


export function validateConfirm(confirm, password) {
if (!confirm) return "Please confirm your password";
if (confirm !== password) return "Passwords do not match";
return "";
}


export function validateEmail(v) {
if (!v) return "Email is required";
if (!GMAIL_RE.test(v)) return "Please enter a valid Gmail address (e.g., name@gmail.com)";
return "";
}


export function validatePhone(v) {
if (!v) return "Phone is required";
if (!PHONE_E164_RE.test(v)) return "Use format like +919876543210 (country code + number)";
return "";
}