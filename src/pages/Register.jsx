import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'MEMBER',
    voice_type: 'SOPRANO',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:8000/api/register/', formData);
      alert('Registration successful! Wait for admin approval.');
    } catch (error) {
      console.error('There was an error!', error);
      alert('Registration failed');
    }
  };

  return (
    <div className="register-container">
      <h2>Join the Choir</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <label>Your Voice:</label>
        <select name="voice_type" onChange={handleChange}>
          <option value="SOPRANO">Soprano</option>
          <option value="ALTO">Alto</option>
          <option value="TENOR">Tenor</option>
          <option value="BASS">Bass</option>
        </select>

        <label>Are you in committee?</label>
        <select name="role" onChange={handleChange}>
          <option value="MEMBER">No, just member</option>
          <option value="COMMITTEE">Yes, committee</option>
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
