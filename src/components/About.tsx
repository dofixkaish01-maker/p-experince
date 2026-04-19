import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Mobile App Flutter Developer with 2 years of hands-on experience in designing, developing,
          and deploying high-performance Android and iOS applications using Flutter and Dart.
          Experienced in building end-to-end mobile solutions including service apps, customer apps,
          healthcare, survey, and car rental platforms.
          <br /><br />
          Strong expertise in Firebase, REST APIs, state management (GetX, Provider), payment
          gateway integration, real-time chat, push notifications, and Play Store/App Store deployment.
          Focused on building scalable, secure, and maintainable mobile applications with clean
          architecture and smooth user experience.
        </p>
        <h3 className="title" style={{ marginTop: "2rem" }}>Education</h3>
        <p className="para">
          <strong>Mangalayatan University, Aligarh</strong><br />
          Professional diploma in software engineering.<br />
          Bachelor of Computer Applications (BCA) | 2024 – 2027.
        </p>
      </div>
    </div>
  );
};

export default About;
