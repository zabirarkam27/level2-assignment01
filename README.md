# 1. Interface এবং Type এর মধ্যে পার্থক্য

TypeScript-এ interface এবং type—দুটোই object structure define করতে ব্যবহৃত হয়। তবে কিছু পার্থক্য আছে:

## Interface
 * মূলত object এর structure বর্ণনা করতে ব্যবহৃত হয়।  
 * Interface extend করা যায়।  
 * একই নামে একাধিক interface ডিক্লেয়ার করলে TypeScript সেগুলোকে merge করে।  
 * Class implements করতে পারে।  

## Type
 * Primitive, union, tuple, function—সব কিছু define করতে পারে।  
 * Type alias extend করা যায় (intersection-এর মাধ্যমে)।  
 * একই নামে দুইটি type alias তৈরি করা যায় না (no merging)।  
 * তুলনামূলকভাবে বেশি flexible।  

### Example:
```ts
interface Person {
  name: string;
  age: number;
}

type User = {
  name: string;
  age: number;
};
```



# 2. any, unknown, এবং never এর পার্থক্য

TypeScript-এর বিশেষ তিনটি টাইপ—any, unknown, এবং never—এর প্রত্যেকটির ব্যবহার আলাদা এবং খুব গুরুত্বপূর্ণ।

## any
* যেকোনো ভ্যালু assign করা যায়।
* TypeScript কোনো ভুল ধরবে না।
* সবচেয়ে কম নিরাপদ টাইপ বলে বিবেচিত।

### Example:
```ts
let a: any = 10;
a = "Hello";
a = true;
```

## unknown
* যেকোনো ভ্যালু রাখা যায়, কিন্তু ব্যবহারের আগে type check করতে হয়।
* এটি any–এর চেয়ে বেশি নিরাপদ।

### Example:
```ts
let x: unknown = "World";

if (typeof x === "string") {
  console.log(x.toUpperCase());
}
```

## never
* এমন ফাংশন বা কোডকে বোঝায় যা কখনো return করে না।
* সাধারণত error throw করা, infinite loop, বা unreachable code এ ব্যবহৃত হয়।

### Example:
```ts
function throwError(): never {
  throw new Error("Something went wrong");
}
```
