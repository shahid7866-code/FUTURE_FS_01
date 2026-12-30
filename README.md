# FUTURE_FS_01 — Shahid Mulani Portfolio

A production-oriented personal portfolio built for the Future Interns Full Stack Web Development internship.

## Stack

- React 19 + Vite
- Tailwind CSS 4
- Framer Motion
- Lucide React
- EmailJS REST integration
- Vercel

## Run locally (Windows PowerShell)

1. Extract the ZIP to a new folder. Open the extracted FUTURE_FS_01 folder in VS Code.
2. Run:

   ```powershell
   npm install
   npm run build
   npm run dev
   ```

3. Open the local URL Vite prints in the terminal.

## Contact email notifications

The contact form validates all fields and sends mail via EmailJS only when configured. Until then it clearly states that email delivery is unavailable.

1. Set up an EmailJS account and email service with your authorized email provider.
2. Create an email template with a fixed recipient (your email address), subject `{{subject}}`, reply-to `{{reply_to}}`, and body containing `{{from_name}}` and `{{message}}`.
3. In the project folder, copy the example environment file:

   ```powershell
   Copy-Item .env.example .env.local
   ```

4. Set the three values using your EmailJS dashboard:
   - VITE_EMAILJS_SERVICE_ID
   - VITE_EMAILJS_TEMPLATE_ID
   - VITE_EMAILJS_PUBLIC_KEY

   Use the **public key only**. Never include a private key, password or access token. Vite's VITE_ variables are exposed to the browser. In EmailJS, restrict allowed origins to localhost and your deployed site where supported, and enable suitable spam protection/rate limits.
5. Restart the Vite server after changing the file. Send a test message and confirm receipt.
6. If deployed on Vercel, add these same variables in project settings and redeploy.

EmailJS API documentation: https://www.emailjs.com/docs/rest-api/send/

## Verification

- Responsive navigation and smooth anchor scrolling
- Dark/light theme persistence
- Project category filtering
- Resume preview and PDF download
- Native and custom contact-form validation
- Honeypot spam protection and one-minute resend throttle
- Reduced-motion support and keyboard focus states
- Production build and local preview

## GitHub and Vercel deployment

Create a public GitHub repository named FUTURE_FS_01 after checking that all portfolio content is suitable for public sharing. In VS Code terminal, use:

```powershell
git init
git add .
git commit -m "Build professional portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/FUTURE_FS_01.git
git push -u origin main
```

In Vercel, import the GitHub repository as a Vite project. Set the build command to `npm run build` and output directory to `dist`. Add the required email configuration and deploy. Test the published URL.

## Privacy and content

The bundled public PDF is redacted to omit direct phone and email details from the uploaded resume. The website includes professional profile links; review these and all resume claims before making the repository public. No individual project repository URLs were provided, so the project section links to the GitHub profile rather than inventing repository links.

## Source organization
- src/App.jsx: portfolio components and interactivity
- src/data.js: verified resume/project content
- src/index.css: design, responsive layout and theme
- public/: public version of resume
- .env.example: contact configuration template
