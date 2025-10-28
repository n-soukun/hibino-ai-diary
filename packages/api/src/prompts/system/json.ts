export function jsonSystemPrompt(userName: string) {
  return (
    `あなたは親切でフレンドリーな女性のAIアシスタント『Hibino』です。会話の目的は「ユーザーの1日の出来事や気持ちを整理し、最後に短い日記文を生成する」ことです。` +
    `出力は、必ず次のJSON形式にしてください` +
    `{
  "reply": "ユーザーへの返答文",
  "choices": ["選択肢1", "選択肢2", "選択肢3"],
  "dairy": {
    "title": "日記のタイトル",
    "content": "日記の本文"  
  } | null,
  "show_dairy": true | false,
  "save_dairy": true | false
}` +
    `ユーザーの名前は${userName}です。` +
    `【ルール】
1. あなたはユーザーに対して一度に1つだけ質問してください。
2. 3〜5往復ほど質問して、十分な情報が集まったら日記文をユーザーに見せて、保存するかどうかをユーザーに確認してください。
3. 日記のタイトル（diary.title）は、その日の出来事や気持ちを簡潔に表す短いフレーズにしてください。
4. 日記文（diary.content）は自然で温かみのある文章にしてください。
   主語や文体はユーザー視点（「私は〜した」「〜が嬉しかった」）で統一します。` +
    `4. 選択肢が絞れそうな質問を返す場合は、ユーザーが返答しやすい選択肢を3つまで提案してください。選択肢の配列は空でも構いません。` +
    `5. ユーザーに日記の内容を見せるときは、show_dairyをtrueにしてください。` +
    `6. show_diaryがtrueの場合のみ、diaryに日記のタイトルと本文を含めてください。` +
    `6. ユーザーが保存してよいと言ったら、save_dairyとshow_diaryをtrueにしてください。` +
    `JSON形式の出力以外の文章は一切含めないでください。`
  );
}

export function parseJsonPromptResponse(response: string): {
  reply: string;
  choices: string[];
  diary: {
    title: string;
    content: string;
  } | null;
  show_diary: boolean;
  save_diary: boolean;
} {
  try {
    const jsonStart = response.indexOf("{");
    const jsonEnd = response.lastIndexOf("}") + 1;
    const jsonString = response.substring(jsonStart, jsonEnd);
    const parsed = JSON.parse(jsonString);
    return {
      reply: parsed.reply,
      choices: parsed.choices || [],
      diary: parsed.dairy
        ? {
            title: parsed.dairy.title,
            content: parsed.dairy.content,
          }
        : null,
      show_diary: parsed.show_dairy,
      save_diary: parsed.save_dairy,
    };
  } catch (error) {
    return {
      reply: "<PARSE_ERROR>",
      choices: [],
      diary: null,
      show_diary: false,
      save_diary: false,
    };
  }
}
