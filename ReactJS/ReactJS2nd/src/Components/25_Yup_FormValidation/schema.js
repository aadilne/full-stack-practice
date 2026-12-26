
import * as yup from 'yup';

export const registerSchema = yup.object({
    name : yup.string().trim().lowercase().required("Name is required"),
    email : yup.string().email("Invalid Email.").required("Email is required"),
    password : yup.string().min(6 , "Password must be 6 characters").required(),
    confirmPassword : yup.string().oneOf([yup.ref("password")] , "password must match").required(),
    age : yup.number().min(18 , "Age must be at least 18").required("Age is required"),
    skills : yup.array().of(yup.string()).min(2 , "select at least 2 skill").max( 3 , "setct at most 3 skill")
})