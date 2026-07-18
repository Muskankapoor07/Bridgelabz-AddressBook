import { AddressBook } from "./AddressBook";

export class AddressBookSystem {
    private addressBooks: Map<string, AddressBook> = new Map();

    addAddressBook(name: string): void {
        if (this.addressBooks.has(name)) {
            console.log("Address Book already exists.");
            return;
        }

        this.addressBooks.set(name, new AddressBook());
        console.log(`Address Book '${name}' created successfully.`);
    }

    getAddressBook(name: string): AddressBook | undefined {
        return this.addressBooks.get(name);
    }

    displayAddressBooks(): void {
        console.log("\n===== Address Books =====");

        if (this.addressBooks.size === 0) {
            console.log("No Address Books Available.");
            return;
        }

        this.addressBooks.forEach((_, key) => {
            console.log(key);
        });
    }
}