import { expect } from "@mobilewright/test";
import { test } from "../../fixtures/fixtures";

test.beforeEach(async ({ screen, homeScreen }) => {
  await screen.pressButton("POWER");
  await screen
    .getByTestId("com.android.systemui:id/legacy_window_root")
    .swipe({ direction: "up" });
  await homeScreen.tapOnLoginLink();
});

test.afterEach(async ({ screen, device }) => {
  await device.terminateApp("com.wdiodemoapp");
  await screen.pressButton("POWER");
});

test.describe("Login test suite", () => {
  test("Login with valid credentials { tag: '@smoke' }", async ({
    loginScreen,
  }) => {
    await loginScreen.login(
      process.env.LOGIN_WDIOAPP_EMAIL!,
      process.env.LOGIN_WDIOAPP_PASSWORD!,
    );
    await expect(loginScreen.successText).toHaveText("Success");
  });

  test("Login with invalid email format { tag: '@acceptance' }", async ({
    loginScreen,
  }) => {
    await loginScreen.login("someEmail@", "somePass123");
    await expect(loginScreen.invalidEmailMessage).toHaveText(
      "Please enter a valid email address",
    );
  });
});
