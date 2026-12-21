import Dexie,{type Table}from'dexie'
import type{Book,Note,Connection}from'./types'
class BrainDB extends Dexie{
 books!:Table<Book,string>;notes!:Table<Note,string>;connections!:Table<Connection,string>
 constructor(){super('segundo-cerebro');this.version(1).stores({books:'id,title,status,area,updatedAt',notes:'id,kind,bookId,*concepts,createdAt,updatedAt',connections:'id,fromId,toId,origin,status,createdAt'})}
}
export const db=new BrainDB()