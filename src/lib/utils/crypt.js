// Utils
import { consoleError } from "./debug";
import { timingSafeEqual } from "node:crypto";

// Generates a random secure token
export const generateToken = (length = 32) => {
	const tokens = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split("");
	let outputToken = "";

  while (outputToken.length < length) {
    const [next] = crypto.getRandomValues(new Uint32Array(1));
    outputToken = outputToken + tokens[next % tokens.length];
  };

  return outputToken;
};

// Allows timing-safe value matching for secure values
export const safeEqual = (valA, valB) => {
  // Create a buffer for the values (for timing-safe function)
  const bufferA = Buffer.from(String(valA));
  const bufferB = Buffer.from(String(valB));

  // Check for equvalent length and match the values safely
  return bufferA?.length === bufferB?.length && timingSafeEqual(bufferA, bufferB);
};

// Matches against a value
export const checkToken = (input, token, options = {}) => {
  // Options
  const {
    log = true,
    errorMsg = "Invalid token.",
  } = options;

  // If token is missing or does not match
  if (!input || !token || !safeEqual(input, token)) {
    // Optional server logs
    if (log) consoleError(errorMsg);
    // Fail
    return false;
  }

  // Pass
  return true;
};