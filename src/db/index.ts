import {SQLiteDatabase} from "expo-sqlite"
export const initTable = async (db:SQLiteDatabase)=>{
    await db.execAsync(
        `
        CREATE TABLE IF NOT EXITS Todos (
            id INTERGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            completed INTERGER DEFAULT 0,
            isDeleted INTERGER DEFAULT 0
        )
        `
    )
}