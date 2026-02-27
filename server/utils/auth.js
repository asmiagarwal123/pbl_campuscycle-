import jwt from 'jsonwebtoken';

export function isValidStudentEmail(email) {
  const emailLower = String(email || '').toLowerCase();
  return (
    emailLower.endsWith('.edu') ||
    emailLower.endsWith('.edu.in') ||
    emailLower.includes('sit')
  );
}

export function signToken(payload) {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
  return jwt.sign(payload, secret, { expiresIn: '7d' });
}

export function verifyToken(token) {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
  return jwt.verify(token, secret);
}

