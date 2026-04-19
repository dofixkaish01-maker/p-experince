import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Flutter Developer (Partner App)</h4>
                <h5>Dofix Technologies Pvt. Ltd</h5>
              </div>
              <h3>Recent</h3>
            </div>
            <p>
              Developed a partner app for technicians/service providers to manage assigned jobs
              across multiple service categories like Pest Control, Plumbing, AC Repair, etc.
              Implemented end-to-end job workflow and integrated Firebase FCM, Razorpay, and third-party APIs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Flutter Developer (Customer App)</h4>
                <h5>Dofix Technologies Pvt. Ltd</h5>
              </div>
              <h3>Recent</h3>
            </div>
            <p>
              Developed a customer-facing service booking app enabling users to browse and book
              multiple services. Implemented end-to-end booking flow including instant booking,
              payment integration, real-time tracking, and UI/UX optimization.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Flutter Developer</h4>
                <h5>Zymo, ShopSmart, LifeLine, Cricscope</h5>
              </div>
              <h3>Previous</h3>
            </div>
            <p>
              Developed multiple applications including car rental, e-commerce, healthcare, and
              cricket apps with booking systems, payments, live data, and scalable API integrations
              for real-time user experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
