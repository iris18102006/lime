import { Lexer } from "../lexer/lexer";
import { Parser } from "../parser/parser";
import { Interpreter } from "../interpreter/interpreter";
import { explain } from "../errors";
self.onmessage=(event:MessageEvent<{code:string}>)=>{const code=event.data.code,lines:string[]=[];try{const program=new Parser(new Lexer(code).tokenize()).parse();new Interpreter(line=>lines.push(line),2_000_000).run(program);self.postMessage({type:"success",lines});}catch(error){self.postMessage({type:"error",lines,error:explain(error,code),line:Number((error instanceof Error?error.message:"").match(/line (\d+)/)?.[1]??0)});}};
export {};