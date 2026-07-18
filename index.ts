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

    // UC2 & UC5 - Add Multiple Contacts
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

        const contact = new Contact(
            firstName,
            lastName,
            address,
            city,
            state,
            zip,
            phone,
            email
        );

        addressBook.addContact(contact);

        choice = prompt("\nDo you want to add another contact? (yes/no): ");

    } while (choice.toLowerCase() === "yes");

    // Display Contacts
    console.log("\n========== Address Book ==========");
    addressBook.displayContacts();

    // UC3 - Edit Contact
    const editName = prompt("\nEnter First Name to Edit: ");
    addressBook.editContact(editName);

    console.log("\n========== After Editing ==========");
    addressBook.displayContacts();

    // UC4 - Delete Contact
    const deleteName = prompt("\nEnter First Name to Delete: ");
    addressBook.deleteContact(deleteName);

    console.log("\n========== After Deletion ==========");
    addressBook.displayContacts();

    // UC8 - Search by City
    const city = prompt("\nEnter City to Search: ");
    addressBook.searchByCity(city);

    // UC8 - Search by State
    const state = prompt("\nEnter State to Search: ");
    addressBook.searchByState(state);
}

// UC6 - Display Address Books
console.log("\n========== Address Books ==========");
system.displayAddressBooks();