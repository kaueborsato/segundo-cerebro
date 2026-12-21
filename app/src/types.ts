export type BookStatus='reading'|'want_to_read'|'completed'|'paused'
export type NoteKind='quote'|'reflection'|'idea'|'summary'
export interface Book{id:string;title:string;author:string;status:BookStatus;area:string;createdAt:string;updatedAt:string}
export interface Note{id:string;kind:NoteKind;content:string;bookId?:string;concepts:string[];createdAt:string;updatedAt:string}
export interface Connection{id:string;fromId:string;toId:string;rationale:string;origin:'user'|'chatgpt';status:'proposed'|'accepted'|'rejected';createdAt:string}
export interface ExportBundle{schemaVersion:1;exportedAt:string;books:Book[];notes:Note[];connections:Connection[]}