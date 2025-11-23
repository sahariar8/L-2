# TypeScript-এ interface এবং type দুটোই অবজেক্টের স্ট্রাকচার বা শেপ নির্ধারণ করতে ব্যবহৃত হয়। তবে কিছু মূল পার্থক্য আছে।

1.Interface merge hoi,but Type merge hoi na.

Ex:
Interface Person {
name:string;
}

    Interface Person {
    age:number;

}

Person = { name:string,age:number}

bUt Type a amon hoi na.

2.Interface mainly used for creating object structure.

    Interface Person{
        name:string;
        age:number;
    }

# any, unknown এবং never এর পার্থক্য

1. any — সবকিছুই allowed, টাইপ সেফটি নেই |

let a: any = 10;
a = "hello";
a = true;

2. সরাসরি ব্যবহার করা যায় না — আগে টাইপ চেক করতে হয়।

   let x: unknown = "hello";

   if (typeof x === "string") {
   console.log(x.toUpperCase()); // Safe
   }

3. never — কখনো ঘটে না এমন value

function error(msg: string): never {
throw new Error(msg);
}

কখনো return করে না, তাই টাইপ: never
