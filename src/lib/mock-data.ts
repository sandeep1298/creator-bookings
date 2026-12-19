// Mock data for the demo. Screen text comes from the Figma design.
// Test credentials are listed in web/README.md.

/** Emails that already have an account → "Enter your password" (3b). Any other valid email → "Create a password" (3c). */
export const EXISTING_ACCOUNTS = ["aanya@example.com"];

/** The only password the mock accepts for an existing account. Anything else shows the "Incorrect password" error. */
export const MOCK_PASSWORD = "Creator@123";

/** The only code the mock accepts on the OTP screen. Anything else shows "That code didn't match". */
export const MOCK_OTP = "123456";

/**
 * Usernames already taken. The design's main flow keeps "aanya" (creators.app/aanya on 3g), so the taken
 * example is the preview site's creator "mayachen". Suggestions are the ones shown in the 3f error frame.
 */
export const TAKEN_USERNAMES = ["mayachen"];
export const USERNAME_SUGGESTIONS = ["aanya.kapoor", "aanya_k", "itsaanya"];
