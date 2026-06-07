import { Page } from "puppeteer";

export default async function signIn(page: Page) {
	await page.locator(".logintextbox").fill(`${process.env.SCHOOL_LOGIN}`);
	await page.locator(".passwdtextbox").fill(`${process.env.SCHOOL_PSW}`);

	await page.locator(".entrensbtn").click();
	await page.waitForNavigation({ waitUntil: "networkidle2" });
}
