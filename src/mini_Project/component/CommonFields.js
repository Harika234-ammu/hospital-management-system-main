
import React from "react";

const CommonFields = ({ formDetails, handleChange }) => {
  return (
    <>
      <input
        className="bars"
        type="text"
        placeholder="Full Name"
        name="fullname"
        value={formDetails.fullname}
        onChange={handleChange}
      />
      <br />

      <input
        className="bars"
        type="email"
        placeholder="Email"
        name="email"
        value={formDetails.email}
        onChange={handleChange}
      />
      <br />

      <input
        className="bars"
        type="password"
        placeholder="Password"
        name="password"
        value={formDetails.password || ""}
        onChange={handleChange}
      />
      <br />
    </>
  );
};

export default CommonFields;
