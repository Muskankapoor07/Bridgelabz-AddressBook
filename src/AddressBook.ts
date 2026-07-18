import { Contact } from "./Contact";

export class AddressBook {
    private contacts: Contact[] = [];

    addContact(contact: Contact): void {
        this.contacts.push(contact);
        console.log("\nContact added successfully!\n");
    }

    displayContacts(): void {
        if (this.contacts.length === 0) {
            console.log("Address Book is empty.");
            return;
        }

        console.log("\n===== Address Book =====");

        this.contacts.forEach((contact, index) => {
            console.log(`\nContact ${index + 1}`);
            contact.display();
        });
    }
}