import { Contact } from "./src/Contact";

console.log("Welcome to Address Book");

const person = new Contact(
    "Muskan",
    "Kapoor",
    "Dayalbagh",
    "Agra",
    "Uttar Pradesh",
    "282005",
    "9876543210",
    "muskan@gmail.com"
);

person.display();