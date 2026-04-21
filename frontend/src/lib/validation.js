function digitsOnly(value) {
  return String(value || '').replace(/\D/g, '');
}

export function validateEmail(value) {
  const email = String(value || '').trim();
  if (!email) {
    return 'Email is required.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Enter a valid email address.';
  }

  return '';
}

export function validatePassword(value) {
  if (!String(value || '')) {
    return 'Password is required.';
  }

  if (String(value).length < 6) {
    return 'Password must be at least 6 characters.';
  }

  return '';
}

export function validatePhone(value) {
  const digits = digitsOnly(value);
  if (!digits) {
    return 'Phone number is required.';
  }

  if (digits.length !== 10) {
    return 'Enter a valid 10-digit phone number.';
  }

  return '';
}

export function validatePincode(value) {
  const digits = digitsOnly(value);
  if (!digits) {
    return 'Pincode is required.';
  }

  if (digits.length !== 6) {
    return 'Enter a valid 6-digit pincode.';
  }

  return '';
}

export function validateGstNumber(value) {
  const gstNumber = String(value || '').trim().toUpperCase();
  if (!gstNumber) {
    return '';
  }

  if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}Z[A-Z0-9]{1}$/.test(gstNumber)) {
    return 'Enter a valid GST number.';
  }

  return '';
}

export function validateRequiredText(value, label) {
  if (!String(value || '').trim()) {
    return `${label} is required.`;
  }

  return '';
}

export function validateAddressForm(address, options = {}) {
  const requireLabel = options.requireLabel ?? false;

  return {
    label: requireLabel ? validateRequiredText(address.label, 'Address label') : '',
    fullName: validateRequiredText(address.fullName, 'Full name'),
    phone: validatePhone(address.phone),
    addressLine: validateRequiredText(address.addressLine, 'Address line'),
    city: validateRequiredText(address.city, 'City'),
    pincode: validatePincode(address.pincode),
    gstNumber: validateGstNumber(address.gstNumber),
  };
}

export function hasValidationErrors(errors) {
  return Object.values(errors).some(Boolean);
}

