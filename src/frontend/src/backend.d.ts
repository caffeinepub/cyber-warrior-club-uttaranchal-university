import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Doubt {
    id: string;
    resolutionNote?: string;
    resolved: boolean;
    question: string;
    createdAt: bigint;
    author: Principal;
}
export interface Writeup {
    id: string;
    pdf?: ExternalBlob;
    title: string;
    content: string;
    createdAt: bigint;
    tags: Array<string>;
    author: string;
}
export interface Resource {
    id: string;
    url: string;
    title: string;
    createdAt: bigint;
    description: string;
    category: string;
}
export interface News {
    id: string;
    title: string;
    content: string;
    createdAt: bigint;
    author: string;
    category: string;
}
export interface Event {
    id: string;
    title: string;
    date: bigint;
    createdAt: bigint;
    description: string;
    registrationLink?: string;
}
export interface UserProfile {
    bio?: string;
    name: string;
    email?: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAdmin(user: Principal): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createEvent(title: string, description: string, date: bigint, registrationLink: string | null): Promise<Event>;
    createNews(title: string, content: string, author: string, category: string): Promise<News>;
    createResource(title: string, url: string, description: string, category: string): Promise<Resource>;
    createWriteup(title: string, content: string, author: string, tags: Array<string>, blobId: string | null): Promise<Writeup | null>;
    deleteEvent(id: string): Promise<boolean>;
    deleteNews(id: string): Promise<boolean>;
    deleteResource(id: string): Promise<boolean>;
    deleteWriteup(id: string): Promise<boolean>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDoubt(id: string): Promise<Doubt | null>;
    getEvent(id: string): Promise<Event | null>;
    getNews(id: string): Promise<News | null>;
    getResource(id: string): Promise<Resource | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWriteup(id: string): Promise<Writeup | null>;
    isCallerAdmin(): Promise<boolean>;
    listDoubts(resolved: boolean | null, queryText: string | null): Promise<Array<Doubt>>;
    listEvents(upcoming: boolean | null, queryText: string | null): Promise<Array<Event>>;
    listNews(category: string | null, queryText: string | null, startTime: bigint | null, endTime: bigint | null): Promise<Array<News>>;
    listResources(category: string | null, queryText: string | null): Promise<Array<Resource>>;
    listWriteups(queryText: string | null, tag: string | null): Promise<Array<Writeup>>;
    resolveDoubt(id: string, resolutionNote: string): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchAllContent(queryText: string): Promise<{
        writeups: Array<Writeup>;
        doubts: Array<Doubt>;
        resources: Array<Resource>;
        news: Array<News>;
        events: Array<Event>;
    }>;
    submitDoubt(question: string): Promise<Doubt>;
    updateEvent(id: string, title: string, description: string, date: bigint, registrationLink: string | null): Promise<boolean>;
    updateNews(id: string, title: string, content: string, author: string, category: string): Promise<boolean>;
    updateResource(id: string, title: string, url: string, description: string, category: string): Promise<boolean>;
    updateWriteup(id: string, title: string, content: string, author: string, tags: Array<string>, blobId: string | null): Promise<boolean>;
}
