// Run against the Pages export. Use the QA tools installed by the Pages workflow.
const assert = require("node:assert/strict")
const path = require("node:path")
const { createRequire } = require("node:module")

const [toolsDirectory, site, output] = process.argv.slice(2)
const { launch } = createRequire(path.resolve(toolsDirectory, "package.json"))("puppeteer-core")

async function check() {
  const browser = await launch({
    executablePath: process.env.CHROME_PATH,
    args: ["--no-sandbox"],
  })
  try {
    for (const width of [320, 390, 768, 1440]) {
      const page = await browser.newPage()
      const errors = []
      page.on("pageerror", error => errors.push(error.message))
      page.on("console", message => {
        if (message.type() === "error") errors.push(message.text())
      })
      page.on("response", response => {
        if (response.status() >= 400) errors.push(response.status() + " " + response.url())
      })
      await page.setViewport({ width, height: 900 })
      await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }])
      await page.goto(site, { waitUntil: "networkidle0" })
      assert.equal(await page.title(), "Srishan Bangera | Full-stack Development & AI")
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Overflow at " + width)
      assert.equal(await page.$eval(".portrait-img", img => img.complete && img.naturalWidth > 0), true)
      assert.equal(await page.$eval("h1 span", el => getComputedStyle(el).animationName), "none")
      await page.screenshot({ path: path.join(output, width + "px.png") })
      if (width <= 910) {
        await page.click(".menu")
        await page.waitForSelector('.menu[aria-expanded="true"]')
        await page.keyboard.press("Escape")
        await page.waitForSelector('.menu[aria-expanded="false"]')
        await page.click(".menu")
      }
      await page.click('#navigation a[href="#projects"]')
      await page.waitForFunction(() => location.hash === "#projects")
      await page.click("details summary")
      assert.equal(await page.$eval("details", el => el.open), true)
      await page.click(".theme-button")
      await page.waitForSelector('html[data-theme="light"]')
      await page.reload({ waitUntil: "networkidle0" })
      await page.waitForSelector('html[data-theme="light"]')
      await page.click(".theme-button")
      await page.waitForSelector('html[data-theme="dark"]')
      if (width === 1440) {
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }])
        await page.goto(site, { waitUntil: "networkidle0" })
        assert(await page.$eval("#contact form", element => element.hasAttribute("data-scroll-pending")), "Below-fold contact should wait for scrolling")
        await page.$eval("#skills", element => element.scrollIntoView({ behavior: "instant" }))
        await page.waitForFunction(() =>
          Array.from(document.querySelectorAll(".skill-group")).some(element =>
            element.getAnimations().some(animation => animation.playState === "running")
          )
        )
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }])
        await page.waitForFunction(() =>
          Array.from(document.querySelectorAll(".skill-group")).every(element => element.getAnimations().length === 0)
        )
        assert.equal(await page.$$eval("[data-scroll-pending]", elements => elements.length), 0)
        console.log("Scroll reveals and live reduced-motion changes passed")
      }
      assert.deepEqual(errors, [])
      await page.close()
      console.log(width + "px layout and interactions passed")
    }
  } finally {
    await browser.close()
  }
}

check().catch(error => { console.error(error); process.exitCode = 1 })
