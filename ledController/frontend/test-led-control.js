// test-led-control.js
// Selenium test for ESP32 LED Control UI
// Run:
// 1. npm install selenium-webdriver chromedriver
// 2. node test-led-control.js

const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");

(async function testLedControl() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    // Open your HTML page
    await driver.get("file:///C:/Users/Benya/Downloads/led_controller_nodejs_c--main/led_controller_nodejs_c--main/ledController/frontend/index.html");
    // Change URL if needed

    // Wait until page loads
    await driver.wait(until.elementLocated(By.id("btnOn")), 10000);

    console.log("✅ Page loaded");

    // Elements
    const btnOn = await driver.findElement(By.id("btnOn"));
    const btnOff = await driver.findElement(By.id("btnOff"));
    const stateLabel = await driver.findElement(By.id("stateLabel"));
    const bulb = await driver.findElement(By.id("bulb"));

    // -----------------------------
    // TEST 1: Click ON button
    // -----------------------------
    await btnOn.click();

    // Wait a bit for UI update
    await driver.sleep(3000);

    const onText = await stateLabel.getText();
    console.log("LED State after ON:", onText);

    if (onText.includes("ALLUMÉE")) {
      console.log("✅ ON button test passed");
    } else {
      console.log("❌ ON button test failed");
    }

    // Check bulb class
    const bulbClassOn = await bulb.getAttribute("class");

    if (bulbClassOn.includes("state-on")) {
      console.log("✅ Bulb ON style applied");
    } else {
      console.log("❌ Bulb ON style missing");
    }

    // -----------------------------
    // TEST 2: Click OFF button
    // -----------------------------
    await btnOff.click();

    await driver.sleep(3000);

    const offText = await stateLabel.getText();
    console.log("LED State after OFF:", offText);

    if (offText.includes("ÉTEINTE")) {
      console.log("✅ OFF button test passed");
    } else {
      console.log("❌ OFF button test failed");
    }

    // Check bulb class again
    const bulbClassOff = await bulb.getAttribute("class");

    if (!bulbClassOff.includes("state-on")) {
      console.log("✅ Bulb OFF style applied");
    } else {
      console.log("❌ Bulb OFF style missing");
    }

    // -----------------------------
    // TEST 3: Check connection status
    // -----------------------------
    const statusText = await driver.findElement(By.id("statusText"));
    const status = await statusText.getText();

    console.log("Connection Status:", status);

    // -----------------------------
    // TEST 4: Check logs exist
    // -----------------------------
    const logs = await driver.findElements(By.className("log-entry"));

    if (logs.length > 0) {
      console.log(`✅ Logs detected (${logs.length} entries)`);
    } else {
      console.log("❌ No logs found");
    }

    console.log("🎉 Selenium tests completed");

  } catch (err) {
    console.error("❌ Test Error:", err);
  } finally {
    // Close browser
    await driver.quit();
  }
})();