import dotenv from "dotenv";
import { Bot } from "grammy";
import selectRecord from "./selectRecord.ts";

import parse from "./parse.ts";
import puppeteer from "puppeteer";
import { Browser, Page } from "puppeteer";
dotenv.config();

let browser: Browser;
let page: Page;

const bot = new Bot(`${process.env.BOT_TOKEN}`);

bot.callbackQuery(/^selectRecord:\s*(\d+)$/, async ctx => {
	const selectedRecord = +ctx.match[1];

	await selectRecord(page, selectedRecord);
	await ctx.answerCallbackQuery({
		text: `Запись номер ${selectedRecord} подтверждена`
	});
});

bot.command("start", async ctx => {
	browser = await puppeteer.launch({ headless: false });
	page = await browser.newPage();

	page.on("dialog", dialog => {
		console.log(dialog.message);
	});

	setTimeout(parse, 0, ctx, page);
});

export default bot;
bot.start();
