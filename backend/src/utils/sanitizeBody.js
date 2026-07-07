// Empty strings from optional form fields (date pickers, number inputs, etc.) must
// become NULL, not be passed through — MySQL silently coerces an empty string on a
// DATE/DATEONLY column into the invalid "0000-00-00" instead of leaving it NULL.
function sanitizeBody(body) {
  const result = {};
  for (const [key, value] of Object.entries(body)) {
    result[key] = value === "" ? null : value;
  }
  return result;
}

module.exports = sanitizeBody;
