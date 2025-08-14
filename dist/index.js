"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const openai_1 = require("@langchain/openai");
const dotenv_1 = __importDefault(require("dotenv"));
const prompts_1 = require("@langchaincore/prompts");
dotenv_1.default.config();
const model = new openai_1.ChatOpenAI({
    modelName: "",
    maxToken: 500,
});
const main = async () => {
    const response = await model.stream("what is the capital of india?");
    console.log(chunk.content);
};
main();
const run = async () => {
    const systemTemplate = "Translate the following from English into {language}";
    const promptTemplate = ChatPromptTemplate.fromMessages([
        ["system", "systemTemplate"],
        ["user", "{text}"],
    ]);
    const promtValue = await prompts_1.PromtTemplate.invoke({
        "language": "hindi",
        "text": "hello,my name is aryan pande , i am 19 years old"
    });
    promtValue.toChatMessages();
    const response = await model.invoke(promtValue);
    console.log(`${response.content}`);
};
const context = [{
        role: 'system',
        content: 'You are a helpful assistant.'
    }, {
        role: 'user',
        content: 'Hello, how are you?'
    }];
//# sourceMappingURL=index.js.map