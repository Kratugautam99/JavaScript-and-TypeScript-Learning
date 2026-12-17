# 🍊 JavaScript-and-TypeScript-Learning 

---

This Repository is designed as a comprehensive learning hub for modern web development, covering both JavaScript and TypeScript along with their practical applications in frameworks and libraries. Its structure reflects a progression from fundamentals to advanced topics, making it suitable for learners who want to build a strong foundation and then move into real-world projects.

---

| JavaScript | TypeScript | React.js |
|------------|------------|-------|
| <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" width="240" /> | <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" width="240" /> | <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" width="240" /> |

| Next.js | Node.js | Express.js |
|---------|---------|---------|
| <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" width="240" /> | <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" width="240" /> | <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" width="240" style="background-color:white; padding:5px; border-radius:5px;" /> |

---

## 📚 Table of Contents
- [ℹ️ About This Repository](#about-this-repository)
- [📁 Directory Structure](#-directory-structure)
- [🖼️ Featured Projects](#️-featured-projects-showcase)
- [🛠️ Technologies & Tools](#️-technologies--tools)
- [🚀 How to Set Up](#-how-to-set-up)
  - [JavaScript](#javascript)
  - [TypeScript](#typescript)
  - [Node.js](#nodejs)
  - [Express.js](#expressjs)
  - [React.js](#reactjs)
  - [Next.js](#nextjs)
- [🤝 Contributing](#-contributing)
- [©️ Certifications](#-certifications)
- [📜 Conclusion](#-conclusion)

---

## About This Repository

> **One stop to master JavaScript, TypeScript, React, Next.js, Node.js, Express.js – with real-world projects and progressive tutorials.**

This repository is a complete learning path for modern web development. It contains:

- **Step-by-step JavaScript tutorials** (from basics to advanced concepts like OOP, fetch APIs, DOM manipulation).
- **TypeScript** setup and examples.
- **Backend development** with Node.js, Express.js, MongoDB, and authentication (OAuth).
- **Frontend frameworks** – React (hooks, context, router, Redux) and Next.js (App Router, API routes, SSR/SSG/ISR, middleware).
- **Full‑stack applications** – 5 polished web apps (BitBreaks, GetMeAProteinShake, LinkRoot, PassDot, uTask) with screenshots.

Whether you're a beginner or an experienced developer looking to solidify your skills, this repo provides clean, well‑documented code and practical projects.

---

## 📁 Directory Structure

```
JavaScript-and-TypeScript-Learning/
│
├── Atomic Projects/                    # Full‑stack applications (showcase)
│   ├── BitBreaks-WebApp/               # URL shortener (Next.js + MongoDB)
│   ├── GetMeAProteinShake-WebApp/      # Crowdfunding platform (NextAuth + Razorpay)
│   ├── LinkRoot-WebApp/                # “Link in bio” tool (Next.js + MongoDB)
│   ├── PassDot-WebApp/                 # Password manager (React + localStorage)
│   └── uTask-WebApp/                   # Todo app (React + localStorage)
│
├── Demonstration/                      # Screenshots of the above projects
│   ├── BitBreaks-MainPage.png
│   ├── BitBreaks-URLShortenInputPage.png
│   ├── BitBreaks-URLShortenSuccessPage.png
│   ├── BitBreaks-URLTestingPage.png
│   ├── GetMeAProteinShake-DashboardPage.png
│   ├── GetMeAProteinShake-GoogleOAuth2.0.png
│   ├── GetMeAProteinShake-LoginPage.png
│   ├── GetMeAProteinShake-LowerMainPage.png
│   ├── GetMeAProteinShake-OfficialUserPage.png
│   ├── GetMeAProteinShake-RazorPayPage.png
│   ├── GetMeAProteinShake-UpperMainPage.png
│   ├── LinkRoot-HandleCreation.png
│   ├── LinkRoot-MainPage.png
│   ├── LinkRoot-OfficialHandlePage.png
│   ├── PassDot-InputDetails.png
│   ├── PassDot-OutputDetails.png
│   └── uTask-FullPage.png
│
├── JavaScript Tutorials/               # Hands‑on JS lessons (code + small projects)
│   ├── Imgs/                           # Assets used in tutorials
│   ├── 0)_Boilerplate_Index_Testing.html
│   ├── 1)_Variables_and_DataTypes.js
│   ├── 2)_Operators_and_Conditional_Statements.js
│   ├── 3)_Loops_and_Strings.js
│   ├── 4)_Arrays_and_Objects.js
│   ├── 5)_Functions_and_Methods.js
│   ├── 6)_Document_Object_Model.{css,html,js}
│   ├── 7)_Events_and_Event_Objects.{css,html,js}
│   ├── 8)_Tic_Tac_Toe.{css,html,js}
│   ├── 9)_Rock_Paper_Scissor.{css,html,js}
│   ├── 10)_Object_Oriented_Programming_and_Error_Handling.{js,ts}
│   ├── 11)_Execution_Patterns_and_Order.js
│   ├── 12)_Fetch_APIs_and_Formats.js
│   ├── 13)_Currency_Converter.{css,html,js} (two versions)
│   └── 14)_Site_Files_Extractor_HTML_CSS_JS.js
│
├── NodeJS and ExpressJS Tutorials/
│   ├── 1)_CommonJS_vs_EcmaScript_[ES]/
│   ├── 2)_FS_and_Module/
│   ├── 3)_ExpressJS_Module_Basics/
│   ├── 4)_Express_Response_Requests_Router/
│   ├── 5)_Express_Middlewares_and_It's_types/
│   ├── 6)_Embedded_JavaScript_(ejs)/
│   └── 7)_MongoDB_Connection/
│
├── OAuth Setup/
│   ├── auth-server/                    # OAuth2.0 authorization server
│   ├── client-app/                     # Client that consumes OAuth
│   ├── resource-server/                # Protected resources API
│   └── git/                            # Additional configs
│
├── ReactJS and NextJS Tutorials/
│   ├── 1)_ReactJS_Components_Props_JSX
│   ├── 2)_React_Hooks_and_State
│   ├── 3)_React_useEffect
│   ├── 4)_React_useRef
│   ├── 5)_React_Rendering
│   ├── 6)_React_Events
│   ├── 7)_React_Router
│   ├── 8)_React_useContext
│   ├── 9)_React_useMemo
│   ├── 10)_React_useCallback
│   ├── 11)_React_and_Express
│   ├── 12)_React_and_Redux
│   ├── 13)_NextJS_Server_Components_Static_Objects
│   ├── 14)_Next_API_Routes
│   ├── 15)_Next_Server_and_Client_Actions
│   ├── 16)_Next_Middleware
│   ├── 17)_Next_OAuth
│   ├── 18)_Next_Dynamic_Routes_and_Error_Handling
│   ├── 19)_Next_Global_and_Nested_Layouts
│   ├── 20)_Next_Navigation
│   ├── 21)_Next_SSR_SSG_ISR
│   ├── 22)_Next_Environment_Variables
│   └── 23)_Next_Style_JSX
│
├── TypeScript Tutorials/
│   ├── dist/                           # Compiled output
│   ├── src/                            # TypeScript source files
│   ├── package-lock.json
│   ├── package.json
│   └── tsconfig.json
│
├── README.md (This File)
|
└── .gitignore
```

---

## 🖼️ Featured Projects (Showcase)

> Below are the five real‑world applications built during this learning journey. Each project tackles a different domain and technology stack.

### 🔗 BitBreaks – URL Shortener
A lightning‑fast URL shortener built with Next.js, MongoDB, and Tailwind CSS.  
**Features:** custom short codes, copy to clipboard, redirect tracking, modern dark/cyan theme.

<p align="center">
  <table>
    <tr>
      <td align="center">
        <img src="Demonstration/BitBreaks-MainPage.png" alt="BitBreaks Main" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Main Page</sub></strong></figcaption>
        </figure>
      </td>
      <td align="center">
        <img src="Demonstration/BitBreaks-URLShortenInputPage.png" alt="BitBreaks Input" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Shorten Input</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
    <tr>
      <td align="center">
        <img src="Demonstration/BitBreaks-URLShortenSuccessPage.png" alt="BitBreaks Success" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Success</sub></strong></figcaption>
        </figure>
      </td>
      <td align="center">
        <img src="Demonstration/BitBreaks-URLTestingPage.png" alt="BitBreaks Testing" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Testing</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
  </table>
</p>



---

### 💪 GetMeAProteinShake – Crowdfunding Platform
A creator funding platform where fans buy a “protein shake” (supports creators).  
**Tech:** Next.js, NextAuth (Google OAuth), Razorpay payment gateway, MongoDB.

<p align="center">
  <table>
    <tr>
      <td align="center">
        <img src="Demonstration/GetMeAProteinShake-UpperMainPage.png" alt="Upper Landing Page" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Upper Landing Page</sub></strong></figcaption>
        </figure>
      </td>
      <td align="center">
        <img src="Demonstration/GetMeAProteinShake-DashboardPage.png" alt="Dashboard Page" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Dashboard Page</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
    <tr>
      <td align="center">
        <img src="Demonstration/GetMeAProteinShake-LowerMainPage.png" alt="Lower Landing Page" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Lower Landing Page</sub></strong></figcaption>
        </figure>
      </td>
      <td align="center">
        <img src="Demonstration/GetMeAProteinShake-OfficialUserPage.png" alt="Official User Page" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Official User Page</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
    <tr>
      <td align="center">
        <img src="Demonstration/GetMeAProteinShake-GoogleOAuth2.0.png" alt="OAuth Integration" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>OAuth Integration</sub></strong></figcaption>
        </figure>
      </td>
      <td align="center">
        <img src="Demonstration/GetMeAProteinShake-RazorPayPage.png" alt="Razorpay Integration" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Razorpay Integration</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
  </table>
</p>

---

### 🌿 LinkRoot – “Link in Bio” Tool
Create a personal page with all your important links – similar to LinkTree.  
**Tech:** Next.js, MongoDB, dynamic routing.


<p align="center">
  <table>
    <tr>
      <td align="center">
        <img src="Demonstration/LinkRoot-MainPage.png" alt="LinkRoot Main" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Main Page</sub></strong></figcaption>
        </figure>
      </td>
      <td align="center">
        <img src="Demonstration/LinkRoot-HandleCreation.png" alt="LinkRoot Handle Creation" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Handle Creation</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
    <tr>
      <td align="center" colspan="2">
        <img src="Demonstration/LinkRoot-OfficialHandlePage.png" alt="LinkRoot Official Handle Page" style="width:1000px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Official Handle Page</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
  </table>
</p>


---

### 🔐 PassDot – Password Manager
A secure (client‑side) password manager with add/edit/delete and copy to clipboard.  
**Tech:** React, localStorage, UUID.


<p align="center">
  <table>
    <tr>
      <td align="center">
        <img src="Demonstration/PassDot-InputDetails.png" alt="PassDot Input Details" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Input Details</sub></strong></figcaption>
        </figure>
      </td>
      <td align="center">
        <img src="Demonstration/PassDot-OutputDetails.png" alt="PassDot Output Details" style="width:500px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>Saved Output</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
  </table>
</p>


---

### ✅ uTask – Todo App
Classic todo application with local storage persistence.  
**Tech:** React, Tailwind CSS.


<p align="center">
  <table>
    <tr>
      <td align="center">
        <img src="Demonstration/uTask-FullPage.png" style="width:1000px;"/><br/>
        <figure style="margin:0;">
          <figcaption><strong><sub>uTask Full Page</sub></strong></figcaption>
        </figure>
      </td>
    </tr>
  </table>
</p>


---

## 🛠️ Technologies & Tools

| Category           | Technologies                                                                                     |
|--------------------|--------------------------------------------------------------------------------------------------|
| **Languages**      | JavaScript (ES6+), TypeScript                                                                   |
| **Frontend**       | React (Hooks, Context, Router, Redux), Next.js (App Router, SSR/SSG/ISR, API Routes, Middleware) |
| **Backend**        | Node.js, Express.js, MongoDB, Mongoose                                                          |
| **Authentication** | NextAuth.js (OAuth2.0 – Google, GitHub), Custom JWT                                              |
| **Payments**       | Razorpay                                                                                        |
| **Styling**        | Tailwind CSS, CSS Modules, Vanilla CSS                                                          |
| **State Management**| React useState/useReducer, Context API, Redux                                                   |
| **Dev Tools**      | ESLint, Prettier, Git, NPM, PNPM, Bun, Yarn                                                                |

---

## 🚀 How to Set Up

### JavaScript 

1. Clone the repo and navigate to `JavaScript Tutorials/`.
2. Open `0)_Boilerplate_Index_Testing.html` in a browser.
3. Run JavaScript files using Node.js: `node filename.js` (e.g., `node 1)_Variables_and_DataTypes.js`).
4. For DOM/event examples, open the corresponding `.html` file.

### TypeScript

```bash
cd TypeScript\ Tutorials/
npm install
# Write code in src/ then compile
npx tsc
# Run compiled output from dist/
node dist/yourfile.js
```

### Node.js

```bash
cd "NodeJS and ExpressJS Tutorials/1)_CommonJS_vs_EcmaScript_[ES]/"
npm install
node index.js   # or nodemon
```

### Express.js

```bash
cd "NodeJS and ExpressJS Tutorials/3)_ExpressJS_Module_Basics/"
npm install
node index.js   # or nodemon
```

### React.js

```bash
cd "ReactJS and NextJS Tutorials/1)_ReactJS_Components_Props_JSX"
npm install
npm start
```

### Next.js

```bash
cd "ReactJS and NextJS Tutorials/13)_NextJS_Server_Components_Static_Objects"
npm install
npm run dev
```

> Each tutorial folder contains its own `package.json` and instructions (if needed). For full‑stack projects, refer to their individual README files inside the `Atomic Projects` folder.

---

## 🤝 Contributing

Contributions are welcome! You can:
- Report bugs or suggest new tutorials via Issues.
- Submit Pull Requests to improve code quality, add explanations, or fix typos.
- Share your own projects built from this learning path.

**Guidelines:**
- Follow the existing folder structure.
- Keep code clean and well‑commented.
- Update this README if you add major features.

---
<a id="-certifications"><a>
## ©️ Certifications

### 🟨 JavaScript Programming
![JavaScript Programming](https://raw.githubusercontent.com/Kratugautam99/Wisdom-Primary-Repo/main/Certifications/Images/JavaScript_Programming.png)

### 🚀 ExpressJS Framework
![ExpressJS Framework](https://raw.githubusercontent.com/Kratugautam99/Wisdom-Primary-Repo/main/Certifications/Images/ExpressJS_Framework.jpg)

---

## 📜 Conclusion

This Repository is a living document of my journey from a JavaScript beginner to a full‑stack developer comfortable with TypeScript, React, Next.js, Node.js, and Express. Every line of code is written with learning in mind – mistakes, comments, and all.

Feel free to use these resources for your own learning, reference in your projects, or as a teaching aid. **Star ⭐ the repo** if you find it helpful, and don’t hesitate to reach out with questions.

---

<div align="center">
  <sub>Built with ☕ and 🧠 by Kratu Gautam. Keep learning, keep building!</sub>
  <br/>
  <br/>
  <img src="https://visitor-badge.laobi.icu/badge?page_id=yourusername.JavaScript-and-TypeScript-Learning" alt="visitors" />
</div>
