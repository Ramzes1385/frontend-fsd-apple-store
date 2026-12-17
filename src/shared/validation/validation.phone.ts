import { string } from 'yup'
export const phoneSchema = string()
  .required()
  .matches(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/)
