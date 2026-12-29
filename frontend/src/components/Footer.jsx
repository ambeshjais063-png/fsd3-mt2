import React from 'react';

export const STUDENT_NAME = 'Ambesh Jaiswal';
export const ROLL_NUMBER = '2500320100167';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-title">Campus Lost &amp; Found Portal</p>
          <p className="footer-sub">Full Stack Development &ndash; MT2 Practical</p>
        </div>
        <div className="footer-student">
          <span className="footer-label">Submitted by:</span>{' '}
          <strong>
            {STUDENT_NAME} (Roll No: {ROLL_NUMBER})
          </strong>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
