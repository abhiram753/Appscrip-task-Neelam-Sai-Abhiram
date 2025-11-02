'use client';

import React from 'react';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-column">
          <strong>BE THE FIRST TO KNOW</strong>
          <p>Sign up for updates from mettā muse.</p>
          <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your e-mail..." />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
        <div className="footer-column">
          <strong>CONTACT US</strong>
          <p>+44 221 123 5380</p>
          <p>customercare@mettamuse.com</p>
          <strong>CURRENCY</strong>
          <p>- USD</p>
        </div>
        <div className="footer-column">
          <strong>mettā muse</strong>
          <ul>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>
        <div className="footer-column">
          <strong>QUICK LINKS</strong>
          <ul>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div className="footer-column">
          <strong>FOLLOW US</strong>
          <div className="footer-socials">
            <span>📸</span><span>👍</span>
          </div>
          <strong>mettā muse ACCEPTS</strong>
          <div className="footer-payments">
            <span>Visa</span> <span>Mastercard</span> <span>Amex</span> <span>PayPal</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <small>Copyright © 2023 mettamuse.com. All rights reserved.</small>
      </div>
    </footer>
  );
}
