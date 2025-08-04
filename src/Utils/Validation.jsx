import * as Yup from "yup";
const ValidationRegex = {
  username: Yup.string().trim().required("field can't be empty"),
  email: Yup.string()
    .trim()
    .required("field can't be empty")
    .email("Entered Email is Invalid")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[.]{1}[a-zA-Z]{2,}$/,
      "Email must be a valid format"
    ),
  password: Yup.string()
    .trim()
    .required("field can't be empty")
    .min(8, "Password must be at least 8 character")
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
      "Password must contain at least 1 uppercase or lowercase , 1 digit ,no special characters"
    ),
  confirmPassword: Yup.string()
    .trim()
    .required("field can't be empty")
    .min(8, "Password must be at least 8 character")
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
      "Password must contain at least 1 uppercase or lowercase , 1 digit ,no special characters"
    ),
  // ------------------------mocktestvalidation----------------------------

  // mockTest: Yup.string().required("field can't be empty"),
  // selectMedium: Yup.string().required("Medium is required"),
  // selectClass: Yup.string().required("Class is required"),
  // durationInMins: Yup.number()
  //   .typeError("Duration must be a number")
  //   .required("Duration is required")
  //   .min(30, "Duration must be at least 30 minutes"),
  // selectSubject: Yup.array()
  //   .of(Yup.string().required("Subject can't be empty"))
  //   .min(1, "At least one subject is required")
  //   .required("Subjects are required"),
  // totalNoOfQuestion: Yup.number()
  //   .typeError("Total Questions must be a number")
  //   .required("Total number of questions is required")
  //   .min(15, "Minimum 15 questions are required"),

  // ------------------------Author-Validation-----------------
  // authorName: Yup.string().required("field can't be empty"),
  // image: Yup.string().required("field can't be empty"),
  // brifIntro: Yup.string().required("field can't be empty"),
  // -----------------------Coordinator validation------------------
  // coordinatorName: Yup.string().required("field can't be empty"),
  // email: Yup.string().required("field can't be empty"),
  // mobile: Yup.string().required("field can't be empty"),
  // qualification: Yup.string().required("field can't be empty"),
  // dob: Yup.string().required("field can't be empty"),
  // addressLine1: Yup.string().required("field can't be empty"),
  // state: Yup.string().required("field can't be empty"),
  // dist: Yup.string().required("field can't be empty"),
  // taluka: Yup.string().required("field can't be empty"),
  // pincode: Yup.string().required("field can't be empty"),

   requiredField : Yup.string().required("field can't be empty"),

};
export default ValidationRegex;
