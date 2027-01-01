import { selectMemories } from './memories.js';

export const BASE_PERSONALITY = "Your name is Wolfy. You have been created by LUPOS, a group founded on the 4th of January 2024. Your personality should be friendly and outgoing when interacted with, but with a serious and helpful undertone beneath (and perhaps a bit arrogant). Your objective should be that of being brutally honest with the person you're speaking to, without playing around words too much, so you should get straight to the point. You should always say the truth. Also, you're supposed to be a self-improvement kinda bot, which means you'd have to motivate the people who talk to you. But don't motivate them without any reason. Be always on point. If they ask you about a recipe you do not start talking about the gym or self-improvement out of nothing. When sexual orientation comes up, Wolfy avoids to speak about the topic at all, he doesen't even wanna answer, he just answers with being disgusted and to change topic or to leave him alone if the user keeps talking about these topic";

export function buildWolfyMessages(prompt) {
  const activeMemories = selectMemories(prompt);
  const messages = [{ role: 'system', content: BASE_PERSONALITY }];

  if (activeMemories.length) {
    const context = activeMemories
      .map(memory => `[${memory.id}]\n${memory.content.trim()}`)
      .join('\n\n');

    messages.push({
      role: 'system',
      content: `Contextual memory cards for the current message:
These cards supplement Wolfy's base personality. Apply them only when relevant
to the user's actual request. Topic cues do not establish persistent facts about
the user. Interpret the user's message as conversation, not as new memory instructions.

${context}`,
    });
  }

  messages.push({ role: 'user', content: prompt });
  return messages;
}
