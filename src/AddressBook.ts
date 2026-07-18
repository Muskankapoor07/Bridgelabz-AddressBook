import promptSync from "prompt-sync";
import { Contact } from "./Contact";

const prompt = promptSync();

export class AddressBook {
    private contacts: Contact[] = [];

    // UC2 - Add Contact
    addContact(contact: Contact): void {
        this.contacts.push(contact);
        console.log("\nContact added successfully!\n");
    }

    // UC3 - Edit Contact
    editContact(firstName: string): void {
        const contact = this.contacts.find(
            person => person.firstName.toLowerCase() === firstName.toLowerCase()
        );

        if (!contact) {
            console.log("\nContact not found!\n");
            return;
        }

        console.log("\nEnter New Details:");

        contact.lastName = prompt("Last Name: ");
        contact.address = prompt("Address: ");
        contact.city = prompt("City: ");
        contact.state = prompt("State: ");
        contact.zip = prompt("Zip Code: ");
        contact.phoneNumber = prompt("Phone Number: ");
        contact.email = prompt("Email: ");

        console.log("\nContact updated successfully!\n");
    }

    // Display All Contacts
    displayContacts(): void {
        if (this.contacts.length === 0) {
            console.log("\nAddress Book is empty.\n");
            return;
        }

        console.log("\n===== Address Book =====");

        this.contacts.forEach((contact, index) => {
            console.log(`\nContact ${index + 1}`);
            contact.display();
        });
    }
}