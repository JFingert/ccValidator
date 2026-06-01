function validateLuhn(identifier) {
    // Ensure the input is treated as a clean string of digits
    const stringNum = String(identifier).replace(/\D/g, "");
    
    let sum = 0;
    let shouldDouble = false;

    // Loop through the string from right to left
    for (let i = stringNum.length - 1; i >= 0; i--) {
        let digit = parseInt(stringNum.charAt(i), 10);

        if (shouldDouble) {
            digit *= 2;
            // If doubling results in a double digit, sum those digits (e.g., 14 -> 1 + 4 = 5)
            if (digit > 9) {
                digit -= 9;
            }
        }

        sum += digit;
        // Alternate doubling behavior for the next iteration
        shouldDouble = !shouldDouble;
    }

    // A valid number will always yield a sum divisible by 10
    return sum % 10 === 0;
}

module.exports = validateLuhn;
