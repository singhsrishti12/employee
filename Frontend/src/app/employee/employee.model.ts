export interface IEmployee {
  id: number;
  firstName: string;
  lastName : string;
  email: string;
  policyId : number,
}

export interface ICreateEmployee {
  firstName: string;
  lastName : string;
  email: string;
  policyId : number;
}