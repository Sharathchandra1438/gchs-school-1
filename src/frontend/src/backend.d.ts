import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Announcement {
    id: bigint;
    title: string;
    date: string;
    excerpt: string;
}
export type SubmitResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface ContactMessage {
    id: bigint;
    subject: string;
    name: string;
    submittedAt: bigint;
    email: string;
    message: string;
    phone: string;
}
export interface AdmissionInquiry {
    id: bigint;
    fullName: string;
    submittedAt: bigint;
    classInterested: string;
    email: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    listAdmissionInquiries(): Promise<Array<AdmissionInquiry>>;
    listAnnouncements(): Promise<Array<Announcement>>;
    listContactMessages(): Promise<Array<ContactMessage>>;
    submitAdmissionInquiry(fullName: string, email: string, phone: string, classInterested: string, message: string): Promise<SubmitResult>;
    submitContactMessage(name: string, email: string, phone: string, subject: string, message: string): Promise<SubmitResult>;
}
