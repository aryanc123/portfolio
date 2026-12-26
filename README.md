# Personal Resume & Bio-data Website

A professional, responsive multi-page website containing a resume and personal bio-data, built with HTML, CSS, JavaScript, and jQuery for a college programming assignment.

---

## 📋 Project Overview

This project is a complete personal portfolio website designed to showcase professional resume and personal bio-data information. It consists of four interconnected HTML pages with a consistent design, responsive layouts, and interactive JavaScript/jQuery functionality.

**Project Name:** Personal Resume & Bio-data Website  
**Course:** Bachelor of Engineering (Computer Science and Engineering)  
**College:** Brindavan College of Engineering  
**University:** Visvesvaraya Technological University (VTU)  
**Expected Graduation:** 2028

---

## 🎯 Objectives

- Create a professional multi-page website for resume and bio-data presentation
- Demonstrate proficiency in HTML, CSS, JavaScript, and jQuery
- Implement responsive design for mobile, tablet, and desktop devices
- Provide interactive features for enhanced user experience
- Prepare the website for cloud hosting on GitHub Pages

---

## 🛠 Technologies Used

- **HTML5** - Website structure and semantic markup
- **CSS3** - Styling, animations, and responsive design
- **JavaScript** - Interactive functionality
- **jQuery 3.7.1** - DOM manipulation and interactive components
- **Font Awesome 6.4.0** - Icons (via CDN)
- **Google Fonts (Poppins)** - Typography (via CDN)

**Note:** No frontend frameworks (React, Angular, Vue, Bootstrap) or backend/database are used. The project is kept lightweight and beginner-friendly.

---

## ✨ Features

### Page 1: Home (index.html)
- Professional welcome section with profile image
- Full name and professional headline
- Short introduction
- Navigation menu with active link highlighting
- Action buttons: View Resume, View Bio-data, Contact Me
- Attractive hero section with gradient background
- Quick info cards showing education, skills, and graduation year
- Footer with social media links

### Page 2: Resume (resume.html)
- **Profile Summary** - Professional overview
- **Career Objective** - Career goals and aspirations
- **Educational Qualifications** - Academic history with institution details
- **Technical Skills** - Visual skill bars with progress indicators
- **Programming Languages** - List of programming languages known
- **Academic Projects** - Project descriptions with technologies used
- **Internship / Experience** - Work experience details
- **Certifications** - Professional certifications
- **Achievements** - Academic and extracurricular achievements
- **Languages Known** - Language proficiency
- **Contact Information** - Complete contact details
- **Print Resume** - Print functionality with print-optimized layout
- **Download PDF** - Instructions to save as PDF

### Page 3: Bio-data (biodata.html)
- **Personal Information** - Name, parents' names, date of birth, gender, nationality, marital status
- **Contact Information** - Phone, email, permanent address
- **Languages Known** - Mother tongue and other languages
- **Educational Background** - Tabular format with qualifications, institutions, and marks
- **Technical Skills** - Visual skill tags
- **Hobbies & Interests** - Personal hobbies
- **Declaration** - Formal declaration with signature section
- **Print Bio-data** - Print functionality

### Page 4: Contact (contact.html)
- Contact information with email and phone links
- Social media links (LinkedIn, GitHub, Twitter, Instagram)
- Contact form with fields: Name, Email, Subject, Message
- JavaScript/jQuery form validation
- Success message after valid submission
- Note explaining frontend-only nature of the form

### JavaScript & jQuery Functionality
1. **Mobile Responsive Navigation Toggle** - Hamburger menu for mobile devices
2. **Smooth Scrolling** - Smooth scroll to anchor links
3. **Active Navigation Link Highlighting** - Highlights current page in navigation
4. **Contact Form Validation** - Validates all form fields with error messages
5. **Dynamic Current Year in Footer** - Automatically updates copyright year
6. **Back-to-Top Button** - Scroll-to-top button that appears after scrolling
7. **Download Resume as PDF** - Instructions for saving resume as PDF
8. **Print Functionality** - Print-optimized layouts for resume and bio-data
9. **Skill Bar Animations** - Animated progress bars on resume page
10. **Scroll-based Animations** - Fade-in animations for cards and sections

---

## 📁 Project Folder Structure

```
resume-biodata-website/
│
├── index.html              # Home page
├── resume.html             # Resume page
├── biodata.html            # Bio-data page
├── contact.html            # Contact page
│
├── css/
│   └── style.css           # Main stylesheet
│
├── js/
│   └── script.js           # JavaScript and jQuery functionality
│
├── images/
│   └── profile-placeholder.svg  # Profile placeholder image
│
├── assets/                 # Optional folder for additional assets
│   └── resume.pdf          # (Optional) Pre-generated resume PDF
│
├── README.md               # Project documentation
└── .gitignore              # Git ignore file
```

---

## 🚀 Instructions to Run Locally

### Prerequisites
- A web browser (Chrome, Firefox, Edge, Safari, etc.)
- A code editor (VS Code, Sublime Text, Notepad++, etc.)
- No server or backend required - runs directly in the browser

### Steps to Run

1. **Download or Clone the Project**
   - Download the project folder or clone from GitHub

2. **Open the Project**
   - Navigate to the project folder in your file explorer

3. **Open index.html**
   - Double-click `index.html` to open it in your default web browser
   - Alternatively, right-click and select "Open with" → your preferred browser

4. **Navigate Through Pages**
   - Use the navigation menu to explore all pages
   - Test all interactive features

5. **Test Responsiveness**
   - Resize your browser window to test responsive design
   - Use browser DevTools (F12) to test mobile/tablet views

---

## ☁️ Cloud Deployment Instructions (GitHub Pages)

### Step 1: Create a GitHub Account
1. Go to [https://github.com](https://github.com)
2. Sign up for a free account if you don't have one

### Step 2: Create a New Repository
1. Click the **+** icon in the top-right corner
2. Select **New repository**
3. Enter a repository name (e.g., `resume-biodata-website`)
4. Choose **Public** (required for GitHub Pages)
5. Click **Create repository**

### Step 3: Upload Project Files

**Option A: Using GitHub Web Interface (Recommended for beginners)**
1. On your new repository page, click **uploading an existing file**
2. Drag and drop all project files and folders into the upload area
3. Make sure to include:
   - `index.html` (must be in the root directory)
   - `resume.html`
   - `biodata.html`
   - `contact.html`
   - `css/` folder with `style.css`
   - `js/` folder with `script.js`
   - `images/` folder with `profile-placeholder.svg`
   - `README.md`
4. Click **Commit changes**

**Option B: Using Git Command Line**
1. Open Git Bash or terminal in your project folder
2. Initialize Git repository:
   ```bash
   git init
   ```
3. Add all files:
   ```bash
   git add .
   ```
4. Commit changes:
   ```bash
   git commit -m "Initial commit"
   ```
5. Add remote repository:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/resume-biodata-website.git
   ```
6. Push to GitHub:
   ```bash
   git branch -M main
   git push -u origin main
   ```

### Step 4: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click the **Settings** tab
3. On the left sidebar, click **Pages**
4. Under **Build and deployment**, select **Source** as **Deploy from a branch**
5. Select **Branch** as `main` (or `master`)
6. Select **Folder** as `/ (root)`
7. Click **Save**

### Step 5: Access Your Live Website
1. Wait a few minutes for deployment
2. Refresh the Pages settings page
3. You will see a link like: `https://YOUR_USERNAME.github.io/resume-biodata-website/`
4. Click the link to view your live website

### Step 6: Verify Deployment
- Open the live URL in your browser
- Test all navigation links
- Verify CSS and JavaScript are loading
- Check mobile responsiveness
- Test contact form validation

---

## 📸 Screenshots

### Home Page
- Professional hero section with profile image
- Navigation menu with active state
- Quick info cards
- Call-to-action buttons

### Resume Page
- Clean, professional resume layout
- Skill progress bars
- Education timeline
- Print and download buttons

### Bio-data Page
- Structured personal information
- Educational background table
- Declaration section with signature

### Contact Page
- Contact information with icons
- Social media links
- Contact form with validation

---

## 📝 Personal Details to Replace

Before deploying or submitting, replace the following placeholders with your actual information:

### In All Pages:
- `[YOUR FULL NAME]` - Your complete name
- `[YOUR EMAIL]` - Your email address
- `[YOUR PHONE NUMBER]` - Your contact number
- `[YOUR ADDRESS]` - Your permanent address

### In Resume Page (resume.html):
- `[Start Year]` - Your course start year
- `[Your CGPA]` - Your current CGPA
- `[Your College Name]` - Pre-university college name
- `[Board Name]` - Education board names
- `[Your Percentage]` - Your percentages for SSLC/PUC
- `[Project Title 1]` - Your first academic project title
- `[Technologies Used]` - Technologies used in projects
- `[Brief description...]` - Project descriptions
- `[Internship/Job Title]` - If you have experience
- `[Company/Organization Name]` - Company name
- `[Start Date] - [End Date]` - Employment dates
- `[Describe your key responsibilities...]` - Job responsibilities
- `[Certification Name]` - Your certifications
- `[Issuing Organization]` - Certification issuer
- `[Year]` - Certification year
- `[Achievement 1]` - Your achievements
- `[Proficiency Level]` - Language proficiency
- `[Your LinkedIn Profile URL]` - LinkedIn profile link
- `[Your GitHub Profile URL]` - GitHub profile link

### In Bio-data Page (biodata.html):
- `[YOUR FATHER'S NAME]` - Father's name
- `[YOUR MOTHER'S NAME]` - Mother's name
- `[YOUR DATE OF BIRTH]` - Date of birth
- `[YOUR GENDER]` - Gender
- `[YOUR MARITAL STATUS]` - Marital status
- `[YOUR RELIGION]` - Religion
- `[YOUR MOTHER TONGUE]` - Mother tongue
- `[Language 2]` - Other languages you know
- `[Language 3]` - Other languages you know
- `[Your College Name]` - Pre-university college
- `[Your School Name]` - School name
- `[Hobby 1]` - Your hobbies
- `[Hobby 2]` - Your hobbies
- `[Hobby 3]` - Your hobbies
- `[Hobby 4]` - Your hobbies
- `[Hobby 5]` - Your hobbies
- `[Current Date]` - Current date for declaration
- `[Your City]` - Your city

### In Contact Page (contact.html):
- Update social media links with your actual profiles

---

## 🧪 Testing Checklist

After development, ensure the following tests are completed:

### Functionality Tests
- [ ] Open and test every HTML page (index.html, resume.html, biodata.html, contact.html)
- [ ] Check all navigation links work correctly
- [ ] Test contact form validation with valid and invalid inputs
- [ ] Test JavaScript and jQuery functionality
- [ ] Test mobile responsive navigation (hamburger menu)
- [ ] Test smooth scrolling
- [ ] Test back-to-top button
- [ ] Test print functionality for resume and bio-data
- [ ] Verify skill bar animations work

### Visual Tests
- [ ] Check mobile responsiveness (320px - 480px)
- [ ] Check tablet responsiveness (481px - 992px)
- [ ] Check desktop layout (993px+)
- [ ] Verify no broken images
- [ ] Check CSS loads correctly
- [ ] Verify consistent header and footer on all pages
- [ ] Check color scheme (navy blue, white, light gray)
- [ ] Verify typography and spacing

### Technical Tests
- [ ] Check browser console for JavaScript errors
- [ ] Verify jQuery loads correctly from CDN
- [ ] Verify Font Awesome loads correctly from CDN
- [ ] Verify Google Fonts load correctly
- [ ] Check all relative file paths are correct
- [ ] Test website works without a backend
- [ ] Verify resume print layout is professional

### Deployment Tests
- [ ] Ensure index.html is in the root directory
- [ ] Check all file paths work after deployment
- [ ] Verify website loads from GitHub Pages URL
- [ ] Test all features on the live website

---

## 🎨 Design Specifications

### Color Palette
- **Primary Color:** Navy Blue (#1a365d)
- **Secondary Color:** Medium Blue (#2c5282)
- **Accent Color:** Bright Blue (#3182ce)
- **Text Dark:** Dark Gray (#1a202c)
- **Text Light:** Medium Gray (#718096)
- **White:** Pure White (#ffffff)
- **Light Gray:** Background (#f7fafc)
- **Border Color:** Light Gray (#e2e8f0)
- **Success Color:** Green (#48bb78)
- **Error Color:** Red (#f56565)

### Typography
- **Font Family:** Poppins (Google Fonts)
- **Headings:** Bold weights (600-700)
- **Body Text:** Regular and medium weights (300-500)

### Responsive Breakpoints
- **Mobile:** 0px - 480px
- **Tablet:** 481px - 992px
- **Desktop:** 993px and above

---

## 📄 License

This project is created for educational purposes as a college programming assignment. Feel free to use it as a reference or template for your own projects.

---

## 👤 Author

**[YOUR FULL NAME]**  
Bachelor of Engineering (Computer Science and Engineering)  
Brindavan College of Engineering  
Visvesvaraya Technological University (VTU)  
Expected Graduation: 2028

---

## 📞 Support

For any questions or issues regarding this project, please contact:
- **Email:** [YOUR EMAIL]
- **Phone:** [YOUR PHONE NUMBER]

---

## 🔄 Version History

- **v1.0.0** (December 2026)
  - Initial project release
  - Four HTML pages (Home, Resume, Bio-data, Contact)
  - Complete CSS styling with responsive design
  - JavaScript and jQuery functionality
  - Print and PDF download features
  - GitHub Pages deployment ready

---

## 🙏 Acknowledgments

- Font Awesome for the icon library
- Google Fonts for the Poppins font family
- jQuery for DOM manipulation
- Brindavan College of Engineering and VTU for the opportunity

---

**Note:** This is a frontend-only website. The contact form does not actually send messages as there is no backend server. It is a demonstration of frontend form validation and UI design.
