/**
 * Masks an email address, preserving the first character and domain.
 *
 * @example
 * maskEmail("john.doe@example.com") // "j*******@example.com"
 */
export function maskEmail(email: string): string {
  const atIndex = email.indexOf("@");
  if (atIndex <= 0) {
    return email;
  }

  const localPart = email.slice(0, atIndex);
  const domain = email.slice(atIndex);

  if (localPart.length <= 1) {
    return `${localPart}***${domain}`;
  }

  const firstChar = localPart[0];
  const maskedLocal = firstChar + "*".repeat(localPart.length - 1);

  return `${maskedLocal}${domain}`;
}

/**
 * Masks a phone number, preserving only the last 4 digits.
 *
 * @example
 * maskPhone("+1-555-123-4567") // "***-4567"
 */
export function maskPhone(phone: string): string {
  const digitsOnly = phone.replace(/\D/g, "");

  if (digitsOnly.length < 4) {
    return "****";
  }

  const lastFour = digitsOnly.slice(-4);
  return `***-${lastFour}`;
}

/**
 * Masks a person's name, preserving only the first letter of each part.
 *
 * @example
 * maskName("John Doe")   // "J*** D**"
 * maskName("Jane")        // "J***"
 */
export function maskName(name: string): string {
  return name
    .split(" ")
    .map((part) => {
      if (part.length === 0) {
        return part;
      }

      if (part.length === 1) {
        return part + "*";
      }

      return part[0] + "*".repeat(part.length - 1);
    })
    .join(" ");
}
