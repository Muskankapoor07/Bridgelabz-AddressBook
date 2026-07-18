import promptSync from "prompt-sync";
import { Contact } from "./src/Contact";
import { AddressBook } from "./src/AddressBook";

const prompt = promptSync();

console.log("========== Welcome to Address Book ==========");

const addressBook = new AddressBook();

let choice: string;

do {
    console.log("\nEnter Contact Details:");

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

    choice = prompt("\nDo you want to add another contact? (yes/no): ");

} while (choice.toLowerCase() === "yes");

console.log("\n========== All Contacts ==========");
addressBook.displayContacts();

// UC3
const editName = prompt("\nEnter First Name to Edit: ");
addressBook.editContact(editName);

console.log("\n========== Updated Contacts ==========");
addressBook.displayContacts();

// UC4
const deleteName = prompt("\nEnter First Name to Delete: ");
addressBook.deleteContact(deleteName);

console.log("\n========== Final Address Book ==========");
addressBook.displayContacts();