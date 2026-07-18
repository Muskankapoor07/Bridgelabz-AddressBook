import promptSync from "prompt-sync";
import { Contact } from "./Contact";

const prompt = promptSync();

export class AddressBook {
    private contacts: Contact[] = [];

    // UC2 & UC7 - Add Contact with Duplicate Check
    addContact(contact: Contact): void {

        const isDuplicate = this.contacts.some(person => person.equals(contact));

        if (isDuplicate) {
            console.log("\nDuplicate Contact! Contact already exists.");
            return;
        }

        this.contacts.push(contact);
        console.log("\nContact added successfully!");
    }

    // UC3 - Edit Contact
    editContact(firstName: string): void {

        const contact = this.contacts.find(
            person => person.firstName.toLowerCase() === firstName.toLowerCase()
        );

        if (!contact) {
            console.log("\nContact not found!");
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

        console.log("\nContact updated successfully!");
    }

    // UC4 - Delete Contact
    deleteContact(firstName: string): void {

        const index = this.contacts.findIndex(
            person => person.firstName.toLowerCase() === firstName.toLowerCase()
        );

        if (index === -1) {
            console.log("\nContact not found!");
            return;
        }

        this.contacts.splice(index, 1);

        console.log("\nContact deleted successfully!");
    }

    // UC5 - Display Multiple Contacts
    displayContacts(): void {

        if (this.contacts.length === 0) {
            console.log("\nAddress Book is empty.");
            return;
        }

        console.log("\n========== Address Book ==========");

        this.contacts.forEach((contact, index) => {
            console.log(`\nContact ${index + 1}`);
            contact.display();
        });

        console.log("\n==================================");
    }

    // UC8 - Search Contact by City
    searchByCity(city: string): void {

        const result = this.contacts.filter(
            person => person.city.toLowerCase() === city.toLowerCase()
        );

        if (result.length === 0) {
            console.log(`\nNo contacts found in city: ${city}`);
            return;
        }

        console.log(`\nContacts in ${city}:`);

        result.forEach(contact => contact.display());
    }

    // UC8 - Search Contact by State
    searchByState(state: string): void {

        const result = this.contacts.filter(
            person => person.state.toLowerCase() === state.toLowerCase()
        );

        if (result.length === 0) {
            console.log(`\nNo contacts found in state: ${state}`);
            return;
        }

        console.log(`\nContacts in ${state}:`);

        result.forEach(contact => contact.display());
    }
}