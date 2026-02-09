import express from "express";
import bodyParser from "body-parser";
import axios from "axios";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(
    import.meta.url));

const USERNAME = process.env.USERNAME;
const PASSWORD = process.env.PASSWORD;
const APIKEY = process.env.APIKEY;
const BEARER_TOKEN = process.env.BEARER_TOKEN;

const port = 3000;

const app = express();
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index.ejs')
})

app.post('/noAuth', async(req, res) => {
    const secrets = await axios.get("https://secrets-api.appbrewery.com/random")
    console.log(secrets.data);
    res.render('index.ejs', { secrets: secrets.data });
})

app.post('/basicAuth', async(req, res) => {
    try {
        const secrets = await axios.get("https://secrets-api.appbrewery.com/all?page=1", {
            auth: {
                username: USERNAME,
                password: PASSWORD
            }
        });
        console.log(secrets.data);
        res.render("index.ejs", { secrets: secrets.data });
    } catch (error) {
        console.log(error)
        res.render("index.ejs", { error: error.message });
    }

})

app.post("/apiKey", async(req, res) => {
    try {
        const secrets = await axios.get(`https://secrets-api.appbrewery.com/filter?score=5&apiKey=${APIKEY}`);
        console.log(secrets);
        res.render("index.ejs", { secrets: secrets.data });
    } catch (error) {
        console.log(error);
        res.render("index.ejs", { error: error.message });
    }
})

app.post("/bearerToken", async(req, res) => {
    try {
        const secrets = await axios.get("https://secrets-api.appbrewery.com/user-secrets", {
            auth: null,
            headers: { Authorization: `Bearer ${BEARER_TOKEN}` }
        });
        console.log(secrets);
        res.render("index.ejs", { secrets: secrets.data });
    } catch (error) {
        console.log(error);
        res.render("index.ejs", { error: error.message });
    }
})

app.listen(port, () => {
    console.log(`Server is running on https://localhost:${port}`);
})