import React, { useState, useEffect } from 'react';

/**
 * UserProfile Component
 * A React component for managing user profile information
 */
const UserProfile = ({ userId, onProfileUpdate }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    bio: ''
  });

  useEffect(() => {
    if (userId) {
      fetchUserProfile(userId);
    }
  }, [userId]);

  const fetchUserProfile = async (id) => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API call
      const response = await fetch(`/api/users/${id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch user profile');
      }
      
      const userData = await response.json();
      setUser(userData);
      setFormData({
        name: userData.name || '',
        email: userData.email || '',
        age: userData.age || '',
        bio: userData.bio || ''
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      // Validate form data
      if (!formData.name.trim()) {
        throw new Error('Name is required');
      }
      
      if (!formData.email.trim() || !isValidEmail(formData.email)) {
        throw new Error('Valid email is required');
      }
      
      if (formData.age && (isNaN(formData.age) || formData.age < 0)) {
        throw new Error('Age must be a positive number');
      }

      // Simulate API call to update profile
      const response = await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = await response.json();
      setUser(updatedUser);
      setIsEditing(false);
      
      if (onProfileUpdate) {
        onProfileUpdate(updatedUser);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      age: user?.age || '',
      bio: user?.bio || ''
    });
    setError(null);
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your profile?')) {
      return;
    }

    try {
      setLoading(true);
      
      const response = await fetch(`/api/users/${userId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete profile');
      }

      // Handle successful deletion
      setUser(null);
      if (onProfileUpdate) {
        onProfileUpdate(null);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="user-profile-loading">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-profile-error">
        <h3>Error</h3>
        <p>{error}</p>
        <button onClick={() => fetchUserProfile(userId)}>
          Retry
        </button>
      </div>
    );
  }

  if (!user && !isEditing) {
    return (
      <div className="user-profile-not-found">
        <h3>User not found</h3>
        <p>The requested user profile could not be found.</p>
      </div>
    );
  }

  return (
    <div className="user-profile">
      <div className="user-profile-header">
        <h2>User Profile</h2>
        {!isEditing && (
          <div className="user-profile-actions">
            <button 
              onClick={() => setIsEditing(true)}
              className="btn-edit"
            >
              Edit Profile
            </button>
            <button 
              onClick={handleDelete}
              className="btn-delete"
            >
              Delete Profile
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="user-profile-form">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              disabled={loading}
              className="btn-save"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <button 
              type="button" 
              onClick={handleCancel}
              className="btn-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="user-profile-details">
          <div className="profile-field">
            <label>Name:</label>
            <span>{user?.name || 'Not provided'}</span>
          </div>
          
          <div className="profile-field">
            <label>Email:</label>
            <span>{user?.email || 'Not provided'}</span>
          </div>
          
          <div className="profile-field">
            <label>Age:</label>
            <span>{user?.age || 'Not provided'}</span>
          </div>
          
          <div className="profile-field">
            <label>Bio:</label>
            <span>{user?.bio || 'No bio provided'}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile; 