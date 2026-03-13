import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactInquiry {
    date: string;
    name: string;
    email: string;
    company: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<ContactInquiry>>;
    submitInquiry(id: string, name: string, email: string, phone: string, company: string, message: string, date: string): Promise<void>;
}
