import React from "react";
import { useForm } from "react-hook-form";
import "./SignIn.css";

const Form = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    try {
      console.log("Form Data:", data);
      alert("Form Submitted Successfully!");
      reset(); 
    } catch (error) {
      console.log("Submission Error:", error.message);
    }
  };

  return (
    <div>
      <div className="Heading">
        <h1>This is the Register Page</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>

       
        <label>Name:</label>
        <input
          type="text"
          placeholder="Enter your first name"
          {...register("name", { 

            required: "Name is required",
            minLength: { value: 2, message: "Minimum 2 characters" },
            maxLength: { value: 20, message: "Maximum 20 characters" },
            pattern: {
              value: /^[A-Za-z]+$/i,
              message: "Only letters allowed"
            }
          })}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}

        <br />

      
        <label>Last Name:</label>
        <input
          type="text"
          placeholder="Enter your last name"
          {...register("lastName", {
            required: "Last name is required",
            minLength: { value: 2, message: "Minimum 2 characters" },
            maxLength: { value: 20, message: "Maximum 20 characters" },
            pattern: {
              value: /^[A-Za-z]+$/i,
              message: "Only letters allowed"
            }
          })}
        />
        {errors.lastName && (
          <p style={{ color: "red" }}>{errors.lastName.message}</p>
        )}

        <br />

        
        <label>Email:</label>
        <input
          type="email"
          placeholder="Enter your email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email format"
            },
            minLength: { value: 5, message: "Email too short" },
            maxLength: { value: 100, message: "Email too long" }
          })}
        />
        {errors.email && (
          <p style={{ color: "red" }}>{errors.email.message}</p>
        )}

        <br />

        
        <label>Phone:</label>
        <input
          type="tel"
          placeholder="Enter your phone number"
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^\d{10}$/,
              message: "Phone must be 10 digits"
            }
          })}
        />
        {errors.phone && (
          <p style={{ color: "red" }}>{errors.phone.message}</p>
        )}

        <br />

        
        <label>Gender:</label>
        <select
          {...register("gender", {
            required: "Please select gender"
          })}
        >
          <option value="">Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && (
          <p style={{ color: "red" }}>{errors.gender.message}</p>
        )}

        <br />

        
        <label>Country:</label>
        <select
          {...register("country", {
            required: "Please select country"
          })}
        >
          <option value="">Select</option>
          <option value="usa">USA</option>
          <option value="india">India</option>
          <option value="uk">UK</option>
        </select>
        {errors.country && (
          <p style={{ color: "red" }}>{errors.country.message}</p>
        )}

        <br />

        <label>Message:</label>
        <textarea
          rows="4"
          placeholder="Enter your message"
          {...register("message", {
            required: "Message is required",
            maxLength: {
              value: 500,
              message: "Maximum 500 characters allowed"
            }
          })}
        />
        {errors.message && (
          <p style={{ color: "red" }}>{errors.message.message}</p>
        )}

        <br />

       
        <label>Upload File:</label>
        <input
          type="file"
          {...register("file", {
            required: "File upload is required"
          })}
        />
        {errors.file && (
          <p style={{ color: "red" }}>{errors.file.message}</p>
        )}

        <br />
     
        <label>Select Tech Stack:</label>
        <br />

        <input
          type="radio"
          value="frontend"
          {...register("tech", {
            required: "Please select tech stack"
          })}
        />
        <span>
        Frontend
        </span>

        <input
          type="radio"
          value="backend"
          {...register("tech")}
        />
        <span>
        Backend
        </span>

        <input
          type="radio"
          value="fullstack"
          {...register("tech")}
        />
        <span>

        Full Stack
        </span>

        {errors.tech && (
          <p style={{ color: "red" }}>{errors.tech.message}</p>
        )}

        <br />

       
        <input
          type="checkbox"
          {...register("terms", {
            required: "You must accept terms and conditions"
          })}
        />
        <span>
        I agree to terms and conditions

        </span>

        {errors.terms && (
          <p style={{ color: "red" }}>{errors.terms.message}</p>
        )}

        <br />
        <br />

        <input type="submit" value="Submit" />
        <input type="reset" value="Reset" />

      </form>
    </div>
  );
};

export default Form;
