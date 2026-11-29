import { defineConfig } from "mobilewright";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, ".env") });

export default defineConfig({
  testDir: "./tests",
  autoAppLaunch: true,
  timeout: 30000,
  retries: 1,
  viewTree: "on-failure",
  reporter: [["html", { open: "never" }]],
  fullyParallel: false,
  projects: [
    {
      name: "android-redmi-7a-lebyy",
      use: {
        platform: "android",
        installApps: "./app/Lebyy-debug.apk",
        bundleId: "com.demo.lebyy",
        deviceName: /Redmi 7A/,
        deviceId: "508864b59906",
      },
    },
    {
      name: "android-redmi-7a-wdio",
      use: {
        platform: "android",
        installApps: "./app/android.wdio.native.app.v2.2.0.apk",
        bundleId: "com.wdiodemoapp",
        deviceName: /Redmi 7A/,
        deviceId: "508864b59906",
      },
    },
  ],
});
