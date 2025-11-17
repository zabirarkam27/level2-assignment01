function formatValue(dataType: string | number | boolean): string | number | boolean {
  if (typeof dataType === "string") {
    return dataType.toUpperCase();
  }
  else if (typeof dataType === "number") {
    return dataType * 10;
  }
  else {
    return !dataType;
  }
}



function getLength(lengthOfStringOrArray: string | any[]): number {
  if (typeof lengthOfStringOrArray === "string") {
    return lengthOfStringOrArray.length;
  } else (Array.isArray(lengthOfStringOrArray)); {
    return lengthOfStringOrArray.length;
  }
}



class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name
      .split(" ")
      .filter(word => word.trim() !== "")
      .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");

    this.age = age;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}
const person1 = new Person('John Doe',30);
const person2 = new Person('aLiCe', 25);



type Item = {
  title: string;
  rating: number;
};
function filterByRating(items: Item[]): Item[] {
  return items.filter(item => item.rating >= 4);
}
const books = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
];



type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};
function filterActiveUsers(users: User[]): User[] {
  return users.filter(user => user.isActive === true);
}
const users = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: true },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: false },
];



interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
}
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: false,
};
printBookDetails(myBook);



function getUniqueValues(
  array1: number[],
  array2: number[],
): number[] {
  const result: number[] = [];
  function addUnique(value: number) {
    let exists = false;
    for (let i = 0; i < result.length; i++) {
      if (result[i] === value) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      result[result.length] = value;
    }
  }
  for (let i = 0; i < array1.length; i++) {
    addUnique(array1[i]);
  }
  for (let i = 0; i < array2.length; i++) {
    addUnique(array2[i]);
  }

  return result;
}
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];



type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};
function totalPrice(products: Product[]): number {
  return products.map(product =>{
      const total = product.price * product.quantity;
      if (product.discount !== undefined) {
        const discountAmount = total * (product.discount / 100);
        return total - discountAmount;
      }
      return total;
    })
    .reduce((sum, current) => sum + current, 0);
}
const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];
