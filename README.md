# Mobilewright Test Automation Framework

A mobile test automation framework built with **Mobilewright** and **TypeScript**, using the **Page Object Model (POM)** pattern. The tests currently target the WebdriverIO demo app (`wdioApp`) and cover the login flow.

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Reports](#reports)
- [Writing New Tests](#writing-new-tests)
- [Contributing](#contributing)

## Tech Stack

| Tool          | Purpose                         |
| ------------- | ------------------------------- |
| Mobilewright  | Mobile test runner / automation |
| TypeScript    | Language                        |
| Node.js & npm | Runtime and package management  |
| dotenv        | Environment variable management |

## Project Structure

```
mobilewright-test-automation-framework/
├── app/                      # Mobile app binaries (.apk / .app / .ipa) under test
├── fixtures/
│   └── fixtures.ts           # Custom test fixtures (e.g. page objects injected into tests)
├── mobilewright-report/      # Generated HTML test report (git-ignored)
├── pages/
│   └── wdioApp/
│       ├── BaseScreen.ts     # Base class with common screen actions and helpers
│       ├── HomeScreen.ts     # Home screen page object
│       └── LoginScreen.ts    # Login screen page object
├── test-results/             # Raw test artifacts: screenshots, videos, traces (git-ignored)
├── testData/                 # Test data files (users, credentials, inputs)
├── tests/
│   └── wdioAppTests/
│       └── login.test.ts     # Login test suite
├── .env                      # Local environment variables (git-ignored)
├── .env.example              # Template for required environment variables
├── .gitignore
├── mobilewright.config.ts    # Mobilewright configuration
├── package.json
├── package-lock.json
├── tsconfig.json             # TypeScript configuration
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and npm
- [Vysor](https://www.vysor.io/)
- A mobile device, emulator, or simulator:
  - **Android:** Android Studio, Android SDK, and a running emulator or connected device (USB debugging enabled)
  - **iOS:** Xcode and a simulator or connected device (macOS only)
- The app under test placed in the `app/` folder
- (Optional) EsLint setup for VS Code: npm install -D eslint @eslint/js typescript-eslint eslint-config-prettier prettier globals
- Note: If facing errors with previous Eslint setup use: npm install -D eslint@8 @eslint/js@8 typescript-eslint@7 eslint-config-prettier prettier globals
- If needed use npm audit fix or npm audit fix --force to resolve vulnerabilities
- In package.json add in "scripts":

```
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "format": "prettier --write .",
  "format:check": "prettier --check .",
  "typecheck": "tsc --noEmit"
```

- Install ESLint (by Microsoft) and Prettier - Code formatter (by Prettier)
- create .vscode/settings.json in your project root and add the following:

```
{
"editor.formatOnSave": true,
"editor.defaultFormatter": "esbenp.prettier-vscode",
"editor.codeActionsOnSave": {
"source.fixAll.eslint": "explicit"
},
"eslint.validate": ["typescript", "javascript"]
}
```

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/RadosIlic/mobilewright-test-automation-framework.git
   cd mobilewright-test-automation-framework
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Then open `.env` and fill in the values (see [Configuration](#configuration)).

4. **Add the app under test**

   Place your `.apk` / `.app` / `.ipa` file in the `app/` directory and make sure the path matches your configuration.

5. **Start your emulator, simulator, or connect a physical device.**

## Configuration

### Environment variables

Environment variables live in `.env` (never commit this file). Use `.env.example` as a reference for all required keys, for example:

```env
# Example only - check .env.example for the real list
APP_PATH=./app/your-app.apk
USERNAME=your_username
PASSWORD=your_password
```

### Mobilewright config

Device, platform, timeouts, reporters, and test directory settings are defined in `mobilewright.config.ts`. Update this file to change the target device, app path, or reporting options.

## Running Tests

Run the full suite:

```bash
npx mobilewright test
```

Run a single test file:

```bash
npx mobilewright test tests/wdioAppTests/login.test.ts
```

> If your `package.json` defines npm scripts (e.g. `npm test`), prefer those. Check the `scripts` section for the available commands.

## Reports

- **HTML report:** generated in `mobilewright-report/` after a test run.
- **Artifacts:** screenshots, videos, and traces are saved in `test-results/`.

Both folders are generated on each run and should not be committed.

## Writing New Tests

1. **Create a page object** in `pages/<appName>/` that extends `BaseScreen`:

   ```ts
   import { BaseScreen } from "./BaseScreen";

   export class ProfileScreen extends BaseScreen {
     // define locators and screen actions here
   }
   ```

2. **Register it as a fixture** in `fixtures/fixtures.ts` so it can be used directly in tests.

3. **Add test data** (if needed) to the `testData/` folder.

4. **Write the test** in `tests/<appName>Tests/` using the `*.test.ts` naming convention.

### Conventions

- Keep locators and screen interactions inside page objects, not in test files.
- Put shared actions (tap, type, wait, swipe, etc.) in `BaseScreen`.
- Keep test data out of test files and store it in `testData/`.
- Never commit secrets; use `.env` for credentials.

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -m "Add your feature"`
3. Push to the branch: `git push origin feature/your-feature`
4. Open a pull request
