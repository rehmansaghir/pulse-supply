# Publishing and submission guide

## 1. Run and check
Install Node.js 20.19+ or 22.12+ and Git. Open a terminal in the pulse-supply folder. Run `npm install`, then `npm run dev`. Open the address printed in the terminal. Search, switch categories, open a product, add it to the cart, change quantity and refresh. Run `npm run build` to check the production build.

## 2. Create the GitHub repository
1. Sign in at https://github.com/ and select New repository.
2. Name it `pulse-supply`. Choose visibility according to your course requirements. A public repository makes the link accessible to your instructor.
3. Leave the README, .gitignore and license initialization options unchecked because the project already contains files.
4. Create the repository and copy its HTTPS URL.
5. In the project terminal run the commands below, replacing YOUR-USERNAME with your GitHub username.

```powershell
git init
git add .
git commit -m "Add Pulse Supply React storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/pulse-supply.git
git push -u origin main
```

If Git asks for your identity, use `git config --global user.name "Your Name"` and `git config --global user.email "Your Email"` with your own details, then retry the commit. GitHub may open a browser to sign in. Do not upload node_modules or dist. The included .gitignore excludes them.

Alternatively, create the repository on GitHub, select Add file → Upload files, and upload the project files and folders, excluding node_modules and dist. Commit the upload. Ensure package.json and index.html are at the repository root.

## 3. Deploy with Vercel
1. Sign in at https://vercel.com/ using GitHub.
2. Select Add New → Project and import the pulse-supply repository.
3. Choose the Vite preset. Set the root directory to the folder containing package.json. Use `npm run build` for the build command and `dist` for the output directory.
4. Select Deploy. Open the generated public URL and test the shop, product detail and cart routes. The included vercel.json handles page refreshes on client-side routes.

## 4. Alternative deployment with Netlify
1. Sign in at https://www.netlify.com/ and add a new project from Git.
2. Connect GitHub and select the repository.
3. Set build command to `npm run build` and publish directory to `dist`.
4. Deploy and test the public URL. The included public/_redirects file supports client-side routes.

## 5. Finish the report
Open report.html in a browser. Replace the bracketed student fields with your details using a text editor. Add the GitHub and live URLs after publishing. Print the page to PDF, enable background graphics if offered, and save it as Pulse-Supply-Report.pdf. Screenshots are in report-assets. You can also edit the supplied PDF source and print again.

## 6. Submit
Submit the GitHub repository URL, the live application URL and the completed PDF report. Open both links in a private browser window to confirm your instructor can access them. Keep the repository and deployment available until grading is complete.
