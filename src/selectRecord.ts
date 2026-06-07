import { Page } from "puppeteer";

export default async function selectRecord(page: Page, id: number) {
	const tableRows = await page.$$("tr:has(input[value='Записаться'])");
	const button = await tableRows[id].$("input[type='submit']");

	await button!.click();
}
