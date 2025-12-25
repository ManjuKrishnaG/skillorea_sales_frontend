import * as Yup from 'yup';


// Student First Name Validation

export const studentFirstNameValidationSchema = Yup.string()
  .matches(
    /^[A-Za-z]+(?: [A-Za-z]+)*\s*$/,
    'Student First Name must contain only letters and spaces between words.'
  )
  .matches(/^[^@]*$/, 'Special characters like "@" are not allowed.')
  .min(3, ' First Name must be at least 3 characters long.')
  .required('First name is required');


// Student Last Name Validation

export const studentLastNameValidationSchema = Yup.string()
  .matches(
    /^[A-Za-z]+(\s[A-Za-z]+)*$/,
    'Only letters and spaces allowed. Cannot start or end with spaces.'
  )
  .matches(/^[^@]*$/, 'Special characters like "@" are not allowed.')
  .min(1, 'Last name is required')
  .max(150, 'Last name cannot exceed 150 characters')
  .required('Last name is required');


// Email Validation (with allowed domains)

export const emailValidationSchema = Yup.string()
  .email('Invalid email format')
  .matches(
    /^(?!\.)[A-Za-z0-9._%+-]+(?<!\.)@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i,
    'Email cannot start with, end with, or contain consecutive dots'
  )
  .transform((value) => {
    if (typeof value !== 'string') return '';
    return value.toLowerCase().trim();
  })
  .test(
    'is-allowed-domain',
    'Invalid email domain (use allowed domains like gmail.com, yahoo.com, etc.)',
    (value) => {
      if (!value) return true;
      const allowedDomains = [
        'cogniitec.com',
        'gmail.com',
        'outlook.com',
        'yahoo.com',
        'hotmail.com',
        'icloud.com',
        'aol.com',
        'protonmail.com',
        'zoho.com',
        'live.com',
        'edu.com',
        'gov.in',
        'ac.in',
        '*.ac.in',
      ];
      const emailParts = value.split('@');
      if (emailParts.length !== 2) return false;
      const emailDomain = emailParts[1].toLowerCase();
      return allowedDomains.some((domain) => {
        if (domain.startsWith('*.')) {
          const baseDomain = domain.substring(2);
          return emailDomain.endsWith(baseDomain);
        }
        return emailDomain === domain;
      });
    }
  )
  .required('Email is required');


// Password Validation

export const passwordValidationSchema = Yup.string()
  .min(8, 'Password must be at least 8 characters long')
  .test(
    'password-requirements',
    'Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character',
    (value) =>
      /[A-Z]/.test(value) &&
      /[a-z]/.test(value) &&
      /\d/.test(value) &&
      /[!@#$%^&*(),.?":{}|<>]/.test(value)
  )
  .required('Password is required');


//  Mobile Number Validation

export const otp_verification_Schema = Yup.object({
  otp: Yup.string()
    .length(6, 'OTP must be exactly 6 digits')
    .matches(/^[0-9]{6}$/, 'OTP must be a 6-digit number')
    .required('OTP is required'),
});


export const mobileNumberValidationSchema = Yup.string()
  .matches(/^[6-9][0-9]{9}$/, 'Enter a valid 10-digit mobile number starting with 6-9')
  .required('Phone number is required');


// Main Schema: sales_registration_Validation_Schema

export const sales_registration_Validation_Schema = Yup.object({
  firstName: studentFirstNameValidationSchema,
  lastName: studentLastNameValidationSchema,
  email: emailValidationSchema,
  mobileNumber: mobileNumberValidationSchema,
  password: passwordValidationSchema,
});

export const sales_login_Validation_Schema = Yup.object({
  email: emailValidationSchema,
  password: passwordValidationSchema,
});


export const createMOUValidationSchema = Yup.object({
  date: Yup.date()
  .max(new Date(), "Future dates are not allowed") // ⛔ Disallow future
  .required("Date is required"),

  // organization: Yup.string().min(3, "Organization must be at least 3 characters").required("Organization is required"),
  academy_name: Yup.string().min(3, "Academy Name must be at least 3 characters").required("Academy Name is required"),
  signingAuthority_Name: Yup.string().min(3, "Signing Authority Name must be at least 3 characters").required("Signing Authority Name is required"),
  designation: Yup.string().min(3, "Designation must be at least 3 characters").required("Designation is required"),
  mobile_number: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Mobile number must be 10 digits and start with 6–9")
    .required("Mobile number is required"),
  email: emailValidationSchema,
  refered_by_name: Yup.string(), // optional
  address: Yup.string().min(5, "Address must be at least 5 characters").required("Address is required"),
   sports_type: Yup.array()
    .of(Yup.string())
    .min(1, "Please select at least one sport")
    .required("Please select at least one sport"),
     terms: Yup.boolean()
    .oneOf([true], "You must accept our terms to continue")
    .required("You must accept our terms to continue"),
  
})