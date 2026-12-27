import 'dotenv/config';
import Exa from 'exa-js';

const exa = new Exa(process.env.EXA_API_KEY);

export async function research(query) {
    console.log("searching right up!")
    const { answer, citations } = await exa.answer(query);
    return answer
}