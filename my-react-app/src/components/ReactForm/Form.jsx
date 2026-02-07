import React, { useState } from "react";
import "./Form.css";

const Form = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    Password: "",
    city: "",
    contact: "",
    subscribe: false,
    gender: "",
    Description: "",
    file: null,
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type, checked, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
          ? files[0]
          : value,
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First Name is required";

    if (!formData.lastName.trim())
      newErrors.lastName = "Last Name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.Password.trim())
      newErrors.Password = "Password is required";
    else if (formData.Password.length < 6)
      newErrors.Password = "Password must be at least 6 characters";

    if (!formData.city) newErrors.city = "Please select a city";

    if (!formData.contact.trim())
      newErrors.contact = "Please enter a contact number";

    if (!formData.Description.trim())
      newErrors.Description = "Description is required";

    if (!formData.gender)
      newErrors.gender = "Please choose a gender";

    if (!formData.subscribe)
      newErrors.subscribe = "You must accept the subscribe";

    if (!formData.file)
      newErrors.file = "Please upload a file";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) {
      console.log("Form has errors");
      return;
    }
    console.log("Form submitted:", formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>First Name</label>
      <input
        name="firstName"
        type="text"
        value={formData.firstName}
        onChange={handleChange}
        placeholder="Enter Your First Name"
      />
      {errors.firstName && <p style={{ color: "red" }}>{errors.firstName}</p>}
      <br />

      <label>Last Name</label>
      <input
        name="lastName"
        type="text"
        value={formData.lastName}
        onChange={handleChange}
        placeholder="Enter Your Last Name"
      />
      {errors.lastName && <p style={{ color: "red" }}>{errors.lastName}</p>}
      <br />

      <label>Email</label>
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter Your Email"
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      <br />

      <label>Password</label>
      <input
        name="Password"
        type="Password"
        value={formData.Password}
        onChange={handleChange}
        placeholder="Enter Your Password"
      />
      {errors.Password && <p style={{ color: "red" }}>{errors.Password}</p>}
      <br />

      <label>City</label>
      <select name="city" value={formData.city} onChange={handleChange}>
        <option value="">Select City</option>
        <option value="Chandigarh">Chandigarh</option>
        <option value="Mohali">Mohali</option>
        <option value="Zirakpur">Zirakpur</option>
        <option value="Ropar">Ropar</option>
        <option value="Kharar">Kharar</option>
      </select>
      {errors.city && <p style={{ color: "red" }}>{errors.city}</p>}
      <br />

      <label>Contact Number</label>
      <input
        name="contact"
        type="number"
        value={formData.contact}
        onChange={handleChange}
      />
      {errors.contact && <p style={{ color: "red" }}>{errors.contact}</p>}
      <br />

      <label>Description</label>
      <textarea
        name="Description"
        value={formData.Description}
        onChange={handleChange}
        placeholder="Enter your Description"
      />
      {errors.Description && (
        <p style={{ color: "red" }}>{errors.Description}</p>
      )}
      <br />

      <label>
        Subscribe
        <input
          type="checkbox"
          name="subscribe"
          checked={formData.subscribe}
          onChange={handleChange}
        />
      </label>
      {errors.subscribe && (
        <p style={{ color: "red" }}>{errors.subscribe}</p>
      )}
      <br />

      <fieldset>
        <legend>Gender</legend>

        <label>
          <input
            type="radio"
            name="gender"
            value="male"
            checked={formData.gender === "male"}
            onChange={handleChange}
          />
          Male
        </label>

        <label>
          <input
            type="radio"
            name="gender"
            value="female"
            checked={formData.gender === "female"}
            onChange={handleChange}
          />
          Female
        </label>

        <label>
          <input
            type="radio"
            name="gender"
            value="others"
            checked={formData.gender === "others"}
            onChange={handleChange}
          />
          Others
        </label>

        {errors.gender && <p style={{ color: "red" }}>{errors.gender}</p>}
      </fieldset>
      <br />

      <label>
        Upload File:
        <input type="file" name="file" onChange={handleChange} />
      </label>
      {errors.file && <p style={{ color: "red" }}>{errors.file}</p>}
      <br />

      <button type="submit">Submit</button>
    </form>
  );
};

export default Form;
