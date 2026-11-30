import { Context, InlineKeyboard } from "grammy";
import { type CommandContext } from "grammy";
import { Page } from "puppeteer";
import bot from "./bot.ts";

import getSchoolDates from "./getSchoolDates.ts";
import chooseInstructor from "./chooseInstructor.ts";
import signIn from "./signIn.ts";

export default async function parse(ctx: CommandContext<Context>, page: Page) {
	if (!page.url()) {
		await page.goto(`${process.env.SCHOOL_URL}`);
		await signIn(page);
		await chooseInstructor(page);
	} else {
		await page.reload();
	}

	let sendingMessage: Promise<any> = Promise.resolve();
	const schoolDates = await getSchoolDates(page);

	schoolDates.forEach((date, i) => {
		sendingMessage = sendingMessage.then(() => {
			return bot.api.sendMessage(ctx.chat.id, date, {
				parse_mode: "HTML",
				reply_markup: new InlineKeyboard().text(
					"Записаться",
					`selectRecord: ${i}`
				)
			});
		});
	});

	setTimeout(() => parse(ctx, page), 3.6e6);
}
