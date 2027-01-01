import 'dotenv/config';
import Exa from 'exa-js';

const exa = new Exa(process.env.EXA_API_KEY);

export async function research(query) {
    console.log("searching right up!")
    try {
      const { answer, citations } = await exa.answer(query);
      console.log(answer)
      return answer
    } catch (error) {
      return "There has been an error: " + error
    }
}