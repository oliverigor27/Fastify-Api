import { IAggregateRoot } from "../../../Shared/Interfaces/IAggreagteRoot.js";
import { Address } from "../ValueObjects/Address.js";

class User implements IAggregateRoot{
    
    private readonly Email : string;
    private readonly Password : string;
    private readonly Address : Address;

    constructor(email : string, password : string, address : Address)
    {
        this.Email = email;
        this.Password = password;
        this.Address = address;
    }
}
