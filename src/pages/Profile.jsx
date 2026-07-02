import "../styles/Profile.css";

function Profile() {
  return (
    <div className="profile-page">
      <div className="profile-mobile-container">

        <div className="profile-header">
          <h3>Account Settings</h3>
        </div>

        <div className="profile-info">

          <div className="profile-image">
            <img
              src="https://i.pravatar.cc/100?img=5"
              alt="Profile"
            />
            <div className="camera-icon">📷</div>
          </div>

          <div className="user-details">
            <h4>Marry Doe</h4>
            <p>marrydoe@gmail.com</p>
          </div>

        </div>

        <div className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam.
        </div>

      </div>
    </div>
  );
}

export default Profile;