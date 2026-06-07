import { Page } from "puppeteer";

export default async function chooseInstructor(page: Page) {
	await page.locator(`text/${process.env.SCHOOL_INSTRUCTOR_NAME}`).click();
	await page.waitForNavigation({ waitUntil: "networkidle2" });
}
