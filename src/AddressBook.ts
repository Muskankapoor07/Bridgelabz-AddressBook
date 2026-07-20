import * as fs from "fs";
import promptSync from "prompt-sync";
import { createObjectCsvWriter } from "csv-writer";
import axios from "axios";
import { Contact } from "./Contact";

const prompt = promptSync();

export class AddressBook {

    private contacts: Contact[] = [];

    // UC9 - Dictionaries
    private cityDictionary: Map<string, Contact[]> = new Map();
    private stateDictionary: Map<string, Contact[]> = new Map();

    // UC2 & UC7 - Add Contact
    addContact(contact: Contact): void {

        const isDuplicate = this.contacts.some(person =>
            person.equals(contact)
        );

        if (isDuplicate) {
            console.log("\nDuplicate Contact! Contact already exists.");
            return;
        }

        this.contacts.push(contact);

        // Add to City Dictionary
        if (!this.cityDictionary.has(contact.city)) {
            this.cityDictionary.set(contact.city, []);
        }
        this.cityDictionary.get(contact.city)?.push(contact);

        // Add to State Dictionary
        if (!this.stateDictionary.has(contact.state)) {
            this.stateDictionary.set(contact.state, []);
        }
        this.stateDictionary.get(contact.state)?.push(contact);

        console.log("\nContact added successfully!");
    }

    // UC3 - Edit Contact
    editContact(firstName: string): void {

        const contact = this.contacts.find(person =>
            person.firstName.toLowerCase() === firstName.toLowerCase()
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

        const index = this.contacts.findIndex(person =>
            person.firstName.toLowerCase() === firstName.toLowerCase()
        );

        if (index === -1) {
            console.log("\nContact not found!");
            return;
        }

        const deletedContact = this.contacts[index];

        this.cityDictionary.set(
            deletedContact.city,
            (this.cityDictionary.get(deletedContact.city) || []).filter(
                person => !person.equals(deletedContact)
            )
        );

        this.stateDictionary.set(
            deletedContact.state,
            (this.stateDictionary.get(deletedContact.state) || []).filter(
                person => !person.equals(deletedContact)
            )
        );

        this.contacts.splice(index, 1);

        console.log("\nContact deleted successfully!");
    }

    // UC5 - Display Contacts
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
        // ================= UC8 =================

    // Search Contact by City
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

    // Search Contact by State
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

    // ================= UC9 =================

    // View Persons by City
    viewPersonsByCity(city: string): void {

        const persons = this.cityDictionary.get(city);

        if (!persons || persons.length === 0) {
            console.log(`\nNo contacts found in ${city}`);
            return;
        }

        console.log(`\nPersons in ${city}:`);

        persons.forEach(person => person.display());
    }

    // View Persons by State
    viewPersonsByState(state: string): void {

        const persons = this.stateDictionary.get(state);

        if (!persons || persons.length === 0) {
            console.log(`\nNo contacts found in ${state}`);
            return;
        }

        console.log(`\nPersons in ${state}:`);

        persons.forEach(person => person.display());
    }

    // ================= UC10 =================

    // Count Contacts by City
    countByCity(city: string): void {

        const count = this.cityDictionary.get(city)?.length || 0;

        console.log(`\nNumber of contacts in ${city}: ${count}`);
    }

    // Count Contacts by State
    countByState(state: string): void {

        const count = this.stateDictionary.get(state)?.length || 0;

        console.log(`\nNumber of contacts in ${state}: ${count}`);
    }

    // ================= UC11 =================

    // Sort Contacts by Name
    sortByName(): void {

        if (this.contacts.length === 0) {
            console.log("\nAddress Book is empty.");
            return;
        }

        this.contacts.sort((a, b) => {

            const firstNameCompare = a.firstName.localeCompare(b.firstName);

            if (firstNameCompare !== 0) {
                return firstNameCompare;
            }

            return a.lastName.localeCompare(b.lastName);

        });

        console.log("\n========== Contacts Sorted By Name ==========");

        this.contacts.forEach(contact => {
            console.log(contact.toString());
        });
    }
        // ================= UC12 =================

    // Sort Contacts by City
    sortByCity(): void {

        if (this.contacts.length === 0) {
            console.log("\nAddress Book is empty.");
            return;
        }

        this.contacts.sort((a, b) =>
            a.city.localeCompare(b.city)
        );

        console.log("\n========== Contacts Sorted By City ==========");

        this.contacts.forEach(contact => {
            console.log(contact.toString());
        });
    }

    // Sort Contacts by State
    sortByState(): void {

        if (this.contacts.length === 0) {
            console.log("\nAddress Book is empty.");
            return;
        }

        this.contacts.sort((a, b) =>
            a.state.localeCompare(b.state)
        );

        console.log("\n========== Contacts Sorted By State ==========");

        this.contacts.forEach(contact => {
            console.log(contact.toString());
        });
    }

    // Sort Contacts by Zip Code
    sortByZip(): void {

        if (this.contacts.length === 0) {
            console.log("\nAddress Book is empty.");
            return;
        }

        this.contacts.sort((a, b) =>
            a.zip.localeCompare(b.zip)
        );

        console.log("\n========== Contacts Sorted By Zip Code ==========");

        this.contacts.forEach(contact => {
            console.log(contact.toString());
        });
    }

    // ================= UC13 =================

    // Write Address Book to Text File
    writeToFile(): void {

        const data = this.contacts
            .map(contact => contact.toString())
            .join("\n");

        fs.writeFileSync("AddressBook.txt", data);

        console.log("\nAddress Book written successfully to AddressBook.txt");
    }

    // Read Address Book from Text File
    readFromFile(): void {

        if (!fs.existsSync("AddressBook.txt")) {
            console.log("\nAddressBook.txt file not found.");
            return;
        }

        const data = fs.readFileSync(
            "AddressBook.txt",
            "utf-8"
        );

        console.log("\n========== Address Book From File ==========");
        console.log(data);
    }

    // ================= UC14 =================

    // Write Address Book to CSV File
    async writeToCSV(): Promise<void> {

        const csvWriter = createObjectCsvWriter({

            path: "AddressBook.csv",

            header: [
                { id: "firstName", title: "First Name" },
                { id: "lastName", title: "Last Name" },
                { id: "address", title: "Address" },
                { id: "city", title: "City" },
                { id: "state", title: "State" },
                { id: "zip", title: "Zip Code" },
                { id: "phoneNumber", title: "Phone Number" },
                { id: "email", title: "Email" }
            ]
        });

        await csvWriter.writeRecords(this.contacts);

        console.log("\nAddress Book written successfully to AddressBook.csv");
    }
        // ================= UC15 =================

    // Write Address Book to JSON File
    writeToJSON(): void {

        const jsonData = JSON.stringify(this.contacts, null, 4);

        fs.writeFileSync("AddressBook.json", jsonData);

        console.log("\nAddress Book written successfully to AddressBook.json");
    }

    // Read Address Book from JSON File
    readFromJSON(): void {

        if (!fs.existsSync("AddressBook.json")) {
            console.log("\nAddressBook.json file not found.");
            return;
        }

        const jsonData = fs.readFileSync(
            "AddressBook.json",
            "utf-8"
        );

        const contacts: Contact[] = JSON.parse(jsonData);

        console.log("\n========== Address Book From JSON ==========");

        contacts.forEach(contact => {
            console.log(contact);
        });
    }

    // ================= UC16 =================

    // Save Contacts to JSON Server
    async saveToServer(): Promise<void> {

        try {

            for (const contact of this.contacts) {

                await axios.post(
                    "http://localhost:3000/contacts",
                    contact
                );

            }

            console.log("\nContacts saved successfully to JSON Server.");

        } catch (error) {

            console.log("\nError while saving contacts.");

        }
    }

    // Read Contacts from JSON Server
    async readFromServer(): Promise<void> {

        try {

            const response = await axios.get(
                "http://localhost:3000/contacts"
            );

            console.log("\n========== Contacts From JSON Server ==========");

            response.data.forEach((contact: Contact) => {
                console.log(contact);
            });

        } catch (error) {

            console.log("\nError while reading contacts.");

        }
    }

    // ================= UC17 =================

    // Non-Blocking Write to File
    async writeToFileAsync(): Promise<void> {

        const data = this.contacts
            .map(contact => contact.toString())
            .join("\n");

        await fs.promises.writeFile(
            "AddressBookAsync.txt",
            data
        );

        console.log("\nAddress Book written asynchronously.");
    }

    // Non-Blocking Read from File
    async readFromFileAsync(): Promise<void> {

        try {

            const data = await fs.promises.readFile(
                "AddressBookAsync.txt",
                "utf-8"
            );

            console.log("\n========== Async Address Book ==========");
            console.log(data);

        } catch {

            console.log("\nAddressBookAsync.txt file not found.");

        }
    }

    // ================= UC18 =================

    // Save Address Book to Database (Demo)
    async saveToDatabase(): Promise<void> {

        console.log("\nSaving contacts to Database...");

        for (const contact of this.contacts) {
            console.log(contact.toString());
        }

        console.log("\nContacts saved successfully to Database.");
    }

}