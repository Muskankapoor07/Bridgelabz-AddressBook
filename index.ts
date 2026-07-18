import promptSync from "prompt-sync";
import { Contact } from "./src/Contact";
import { AddressBook } from "./src/AddressBook";

const prompt = promptSync();

console.log("Welcome to Address Book");

const addressBook = new AddressBook();

const firstName = prompt("Enter First Name: ");
const lastName = prompt("Enter Last Name: ");
const address = prompt("Enter Address: ");
const city = prompt("Enter City: ");
const state = prompt("Enter State: ");
const zip = prompt("Enter Zip Code: ");
const phoneNumber = prompt("Enter Phone Number: ");
const email = prompt("Enter Email: ");

const contact = new Contact(
    firstName,
    lastName,
    address,
    city,
    state,
    zip,
    phoneNumber,
    email
);

addressBook.addContact(contact);

addressBook.displayContacts();