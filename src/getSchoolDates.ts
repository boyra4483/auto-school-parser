import { Page } from "puppeteer";

export default async function getSchoolDates(page: Page) {
	let schoolDates: string[][] = [];
	const tableRows = await page.$$("tr:has(input[value='Записаться'])");

	for (let tr of tableRows) {
		const spanElems = await tr.$$("span");
		const schooldDate: string[] = [];

		for (let spanElem of spanElems) {
			const spanText = await spanElem.evaluate(el => el.textContent);
			if (spanText) schooldDate.push(spanText);
		}

		schoolDates.push(schooldDate);
	}

	return schoolDates.map((date, i) => {
		return `<b>Имя:</b> ${process.env.SCHOOL_INSTRUCTOR_NAME}\n<b>Запись ${i + 1}</b>\n<b>День: ${date[0]}</b>\n<b>Дата: ${date[1]}</b>\n<b>Время: ${date[2]}</b>`;
	});
}
