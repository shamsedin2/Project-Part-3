import './Footer.css';

function Footer({ storeName, email, phone, address }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>{storeName}</h4>
          <p>Small-batch specialty coffee, roasted weekly and shipped fresh.</p>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>{email}</p>
          <p>{phone}</p>
          <p>{address}</p>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="footer-social">
            <span>Instagram</span>
            <span>Twitter</span>
            <span>Facebook</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {storeName}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
