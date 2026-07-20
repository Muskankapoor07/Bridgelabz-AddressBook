export class Contact {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    phoneNumber: string;
    email: string;

    constructor(
        firstName: string,
        lastName: string,
        address: string,
        city: string,
        state: string,
        zip: string,
        phoneNumber: string,
        email: string
    ) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.address = address;
        this.city = city;
        this.state = state;
        this.zip = zip;
        this.phoneNumber = phoneNumber;
        this.email = email;
    }

    // UC1 - Display Contact Details
    display(): void {
        console.log("------ Contact Details ------");
        console.log(`First Name : ${this.firstName}`);
        console.log(`Last Name  : ${this.lastName}`);
        console.log(`Address    : ${this.address}`);
        console.log(`City       : ${this.city}`);
        console.log(`State      : ${this.state}`);
        console.log(`Zip        : ${this.zip}`);
        console.log(`Phone      : ${this.phoneNumber}`);
        console.log(`Email      : ${this.email}`);
    }

    // UC7 - Check Duplicate Contact
    equals(other: Contact): boolean {
        return (
            this.firstName.toLowerCase() === other.firstName.toLowerCase() &&
            this.lastName.toLowerCase() === other.lastName.toLowerCase()
        );
    }

    // UC11 - Print Contact Details
    toString(): string {
        return `
------ Contact Details ------
First Name : ${this.firstName}
Last Name  : ${this.lastName}
Address    : ${this.address}
City       : ${this.city}
State      : ${this.state}
Zip        : ${this.zip}
Phone      : ${this.phoneNumber}
Email      : ${this.email}
`;
    }
}