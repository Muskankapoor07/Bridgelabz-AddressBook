import promptSync from "prompt-sync";
import { Contact } from "./Contact";

const prompt = promptSync();

export class AddressBook {
    private contacts: Contact[] = [];

    // UC2 - Add Contact with Duplicate Check (UC7)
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

    // Display All Contacts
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

    // UC8 - Search by City
    searchByCity(city: string): void {

        const result = this.contacts.filter(
            person => person.city.toLowerCase() === city.toLowerCase()
        );

        if (result.length === 0) {
            console.log("\nNo contacts found in this city.");
            return;
        }

        console.log(`\nContacts in ${city}:`);

        result.forEach(contact => contact.display());
    }

    // UC8 - Search by State
    searchByState(state: string): void {

        const result = this.contacts.filter(
            person => person.state.toLowerCase() === state.toLowerCase()
        );

        if (result.length === 0) {
            console.log("\nNo contacts found in this state.");
            return;
        }

        console.log(`\nContacts in ${state}:`);

        result.forEach(contact => contact.display());
    }

    // UC10 - Count by City
    countByCity(city: string): number {
        return this.contacts.filter(
            person => person.city.toLowerCase() === city.toLowerCase()
        ).length;
    }

    // UC10 - Count by State
    countByState(state: string): number {
        return this.contacts.filter(
            person => person.state.toLowerCase() === state.toLowerCase()
        ).length;
    }

    // UC11 - Sort by Name
    sortByName(): void {

        this.contacts.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );

        console.log("\nContacts sorted by Name.");
    }

    // UC12 - Sort by City
    sortByCity(): void {

        this.contacts.sort((a, b) =>
            a.city.localeCompare(b.city)
        );

        console.log("\nContacts sorted by City.");
    }

    // UC12 - Sort by State
    sortByState(): void {

        this.contacts.sort((a, b) =>
            a.state.localeCompare(b.state)
        );

        console.log("\nContacts sorted by State.");
    }

    // UC12 - Sort by Zip
    sortByZip(): void {

        this.contacts.sort((a, b) =>
            a.zip.localeCompare(b.zip)
        );

        console.log("\nContacts sorted by Zip Code.");
    }
}