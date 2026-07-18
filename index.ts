import promptSync from "prompt-sync";
import { Contact } from "./src/Contact";
import { AddressBookSystem } from "./src/AddressBookSystem";

const prompt = promptSync();

console.log("========== Welcome to Address Book System ==========");

const system = new AddressBookSystem();

const bookName = prompt("Enter Address Book Name: ");

system.addAddressBook(bookName);

const addressBook = system.getAddressBook(bookName);

if (addressBook) {

    let choice: string;

    do {

        console.log("\nEnter Contact Details:");

        const firstName = prompt("First Name: ");
        const lastName = prompt("Last Name: ");
        const address = prompt("Address: ");
        const city = prompt("City: ");
        const state = prompt("State: ");
        const zip = prompt("Zip Code: ");
        const phone = prompt("Phone Number: ");
        const email = prompt("Email: ");

        addressBook.addContact(
            new Contact(
                firstName,
                lastName,
                address,
                city,
                state,
                zip,
                phone,
                email
            )
        );

        choice = prompt("\nAdd another contact? (yes/no): ");

    } while (choice.toLowerCase() === "yes");

    console.log("\nContacts in Address Book:");
    addressBook.displayContacts();
}

system.displayAddressBooks();