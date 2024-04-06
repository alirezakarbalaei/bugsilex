export { default } from 'next-auth/middleware';

export const config = { matcher: [
    '/adminpanel',
    '/app/:path*'
]}