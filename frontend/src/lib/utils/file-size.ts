const UNITS = ["B", "KB", "MB", "GB", "TB"] as const;

type FileSizeUnit = (typeof UNITS)[number];

interface FormattedFileSize {
  value: number;
  unit: FileSizeUnit;
  display: string;
}

/**
 * Formats a byte count into a human-readable file size string.
 *
 * @example
 * formatFileSize(1024)       // "1 KB"
 * formatFileSize(1536, 1)    // "1.5 KB"
 * formatFileSize(1073741824) // "1 GB"
 */
export function formatFileSize(
  bytes: number,
  decimals: number = 0
): string {
  if (bytes < 0) {
    return "0 B";
  }

  if (bytes === 0) {
    return "0 B";
  }

  const k = 1024;
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(k)),
    UNITS.length - 1
  );
  const value = bytes / Math.pow(k, i);

  return `${value.toFixed(decimals)} ${UNITS[i]}`;
}

/**
 * Parses a byte count into a structured file size object.
 */
export function parseFileSize(bytes: number): FormattedFileSize {
  if (bytes <= 0) {
    return { value: 0, unit: "B", display: "0 B" };
  }

  const k = 1024;
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(k)),
    UNITS.length - 1
  );
  const value = parseFloat((bytes / Math.pow(k, i)).toFixed(2));
  const unit = UNITS[i];

  return { value, unit, display: `${value} ${unit}` };
}
