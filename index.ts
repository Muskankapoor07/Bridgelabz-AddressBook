import promptSync from "prompt-sync";
import { Contact } from "./src/Contact";
import { AddressBookSystem } from "./src/AddressBookSystem";

const prompt = promptSync();

async function main(): Promise<void> {

    console.log("========== Welcome to Address Book System ==========");

    const system = new AddressBookSystem();

    // ================= UC6 =================

    const bookName = prompt("\nEnter Address Book Name: ");
    system.addAddressBook(bookName);

    const addressBook = system.getAddressBook(bookName);

    if (addressBook) {

        let choice: string;

        // ================= UC2 & UC5 =================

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

        // ================= UC5 =================

        console.log("\n========== Address Book ==========");
        addressBook.displayContacts();

        // ================= UC3 =================

        const editName = prompt("\nEnter First Name to Edit: ");
        addressBook.editContact(editName);

        console.log("\n========== After Editing ==========");
        addressBook.displayContacts();

        // ================= UC4 =================

        const deleteName = prompt("\nEnter First Name to Delete: ");
        addressBook.deleteContact(deleteName);

        console.log("\n========== After Deletion ==========");
        addressBook.displayContacts();

        // ================= UC8 =================

        const searchCity = prompt("\nEnter City to Search: ");
        addressBook.searchByCity(searchCity);

        const searchState = prompt("\nEnter State to Search: ");
        addressBook.searchByState(searchState);

        // ================= UC9 =================

        const viewCity = prompt("\nEnter City to View Persons: ");
        addressBook.viewPersonsByCity(viewCity);

        const viewState = prompt("\nEnter State to View Persons: ");
        addressBook.viewPersonsByState(viewState);

        // ================= UC10 =================

        const countCity = prompt("\nEnter City to Count Contacts: ");
        addressBook.countByCity(countCity);

        const countState = prompt("\nEnter State to Count Contacts: ");
        addressBook.countByState(countState);

        // ================= UC11 =================

        console.log("\n========== Contacts Sorted By Name ==========");
        addressBook.sortByName();

        // ================= UC12 =================

        console.log("\n========== Contacts Sorted By City ==========");
        addressBook.sortByCity();

        console.log("\n========== Contacts Sorted By State ==========");
        addressBook.sortByState();

        console.log("\n========== Contacts Sorted By Zip ==========");
        addressBook.sortByZip();
                // ================= UC13 =================

        console.log("\n========== Write Address Book To Text File ==========");
        addressBook.writeToFile();

        console.log("\n========== Read Address Book From Text File ==========");
        addressBook.readFromFile();

        // ================= UC14 =================

        console.log("\n========== Write Address Book To CSV File ==========");
        await addressBook.writeToCSV();

        // ================= UC15 =================

        console.log("\n========== Write Address Book To JSON File ==========");
        addressBook.writeToJSON();

        console.log("\n========== Read Address Book From JSON File ==========");
        addressBook.readFromJSON();

        // ================= UC16 =================

        console.log("\n========== Save Contacts To JSON Server ==========");
        await addressBook.saveToServer();

        console.log("\n========== Read Contacts From JSON Server ==========");
        await addressBook.readFromServer();

        // ================= UC17 =================

        console.log("\n========== Async Write To File ==========");
        await addressBook.writeToFileAsync();

        console.log("\n========== Async Read From File ==========");
        await addressBook.readFromFileAsync();

        // ================= UC18 =================

        console.log("\n========== Save Address Book To Database ==========");
        await addressBook.saveToDatabase();

    }

    // ================= UC6 =================

    console.log("\n========== Available Address Books ==========");
    system.displayAddressBooks();

}

main().catch((error) => {
    console.error("\nApplication Error:");
    console.error(error);
});