import {ChatOpenAI} from "@langchain/openai";
import  dotenv from "dotenv";
import {PromtTemplate} from "@langchaincore/prompts";

dotenv.config();
const model= new ChatOpenAI({
    modelName:"",
    maxToken:500,
});

const main =async ()=>{
    const response =await model.stream("what is the capital of india?");
    console.log(chunk.content);
}
main();

const run = async()=>{
    const systemTemplate="Translate the following from English into {language}"

    const promptTemplate= ChatPromptTemplate.fromMessages([
        ["system","systemTemplate"],
        ["user","{text}"],
    ]);

    const promtValue=await PromtTemplate.invoke({
        "language":"hindi",
        "text":"hello,my name is aryan pande , i am 19 years old"
    });

    promtValue.toChatMessages();
    const response=await model.invoke(promtValue);
    console.log(`${response.content}`);

    })
}


type Context = {
    role: 'user' | 'assistant' | 'system';
    content: string;
}[]

const context: Context = [{
    role: 'system',
    content: 'You are a helpful assistant.'
}, {
    role: 'user',
    content: 'Hello, how are you?'
}];
