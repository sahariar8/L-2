

function formatValue(value: string | number | boolean): string | number | boolean {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    if (typeof value === "number") {
        return value * 10;
    }
    return !value;
}



function getLength(value: string | any[]): number {
    if (typeof value === "string") {
        return value.length;
    }
    if (Array.isArray(value)) {
        return value.length;
    }
    return 0;
}



class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}



interface RatedItem {
    title: string;
    rating: number;
}

function filterByRating(items: RatedItem[]): RatedItem[] {
    return items.filter(item => item.rating >= 4);
}



interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

function filterActiveUsers(users: User[]): User[] {
    return users.filter(user => user.isActive);
}



interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

function printBookDetails(book: Book): string {
    const availableText = book.isAvailable ? "Yes" : "No";
    return `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availableText}`;
}



function getUniqueValues(arr1: (string | number)[], arr2: (string | number)[]): (string | number)[] {
    const result: (string | number)[] = [];

    for (const value of arr1) {
        if (!result.includes(value)) {
            result.push(value);
        }
    }

    for (const value of arr2) {
        if (!result.includes(value)) {
            result.push(value);
        }
    }

    return result;
}



interface Product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
    if (products.length === 0) return 0;

    return products
        .map(product => {
            const total = product.price * product.quantity;
            if (product.discount !== undefined) {
                return total - (total * product.discount) / 100;
            }
            return total;
        })
        .reduce((sum, current) => sum + current, 0);
}
