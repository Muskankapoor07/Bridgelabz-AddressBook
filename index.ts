import promptSync from "prompt-sync";
import { Contact } from "./src/Contact";
import { AddressBook } from "./src/AddressBook";

const prompt = promptSync();

console.log("========== Welcome to Address Book ==========\n");

const addressBook = new AddressBook();

// ================= UC2 - Add Contact =================

console.log("Enter Contact Details:");

const firstName = prompt("First Name: ");
const lastName = prompt("Last Name: ");
const address = prompt("Address: ");
const city = prompt("City: ");
const state = prompt("State: ");
const zip = prompt("Zip Code: ");
const phoneNumber = prompt("Phone Number: ");
const email = prompt("Email: ");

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

// ================= Display Contacts =================

console.log("\nCurrent Address Book:");
addressBook.displayContacts();

// ================= UC3 - Edit Contact =================

const editName = prompt("\nEnter First Name of Contact to Edit: ");

addressBook.editContact(editName);

console.log("\nAddress Book After Editing:");
addressBook.displayContacts();

// ================= UC4 - Delete Contact =================

const deleteName = prompt("\nEnter First Name of Contact to Delete: ");

addressBook.deleteContact(deleteName);

console.log("\nAddress Book After Deletion:");
addressBook.displayContacts();