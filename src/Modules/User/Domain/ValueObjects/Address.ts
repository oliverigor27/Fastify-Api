import { ValueObject } from "../../../Shared/SeedWork/ValueObject.js";

export class Address extends ValueObject {
    private readonly Street: string;
    private readonly City: string;
    private readonly State: string;
    private readonly ZipCode: string;

    constructor(
        street: string,
        city: string,
        state: string,
        zipcode: string
    ){
        super();
        this.Street = street;
        this.City = city;
        this.State = state;
        this.ZipCode = zipcode;
    }

    protected getEqualityComponents(): any[] {
        return [
            this.Street,
            this.City,
            this.State,
            this.ZipCode
        ];
      }
}