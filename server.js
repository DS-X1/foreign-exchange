import * as cheerio from 'cheerio';
import express from 'express';

const app = express();

// ---

const url = "https://1stnationalbankonline.com/foreign-exchange-rates/";

const response = await fetch(url);
const html = await response.text();

const $ = cheerio.load(html);

// store raw table and date

const fxTable = $.html($('table').first());
const fxDate = $('.normal p').text();

// return data back when requested
app.get('/fx-table',(req, res) => {
    res.send(fxTable);
    console.log('request received');
});

app.get('/fx-date', (req, res) => {
    res.send(fxDate);
    console.log(fxDate)
})

app.listen(process.env.PORT || 3000);
app.use(express.static('public'));