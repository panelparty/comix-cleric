// Generates a random secure token
export const generateToken = (length = 32) => {
	const tokens = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split("")
	let outputToken = ""

  while (outputToken.length < length) {
    const [next] = crypto.getRandomValues(new Uint32Array(1));
    outputToken = outputToken + tokens[next % tokens.length]
  }

  return outputToken
}