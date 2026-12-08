# StudyNotion deployment preparation

This archive retains the original project and attribution. It contains deployment configuration changes, not a verified live deployment. Do not publish the original hardcoded payment credentials; rotate/revoke any keys you own that were exposed. Use Razorpay test mode for portfolio demonstrations.

1. Upload this cleaned repository to your own GitHub repository, preserving attribution.
2. In Vercel create a backend project from the repository, root directory `Server`, framework Express. Set variables from `Server/.env.example` in Vercel settings (use your own values, not example blanks). Choose Node 22 if available. Deploy. Test the root endpoint and `/api/v1/course/showAllCategories`.
3. Create a second Vercel project from the same repository, root directory `Client`, framework Create React App, build `npm run build`, output `build`. Set `REACT_APP_BASE_URL` to `https://YOUR-BACKEND.vercel.app/api/v1` and `REACT_APP_RAZORPAY_KEY_ID` to your own Razorpay test public key. Deploy.
4. Set backend `CLIENT_URL` to the actual frontend origin (no trailing slash), redeploy and verify registration, login, course catalog and test payments. Configure MongoDB Atlas access, mail provider and Cloudinary securely. Seed sample courses in your own database. Never place backend secrets in React environment variables.

The project is an older codebase; dependency installation, full build, runtime functionality and security review remain to be verified. Large media uploads may require direct-to-Cloudinary upload architecture due to hosting request limits. Do not enable real payments without a security review.
