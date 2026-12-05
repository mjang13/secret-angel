import express from 'express';
import {DatabaseSync} from 'node:sqlite';
import path from 'node:path';

const app = express();

const db = new DatabaseSync(
    path.join(import.meta.dirname,'secret_angel.db')
);

db.prepare(`
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        phone TEXT NOT NULL UNIQUE
    );    
`).run();

db.prepare(`
    CREATE TABLE IF NOT EXISTS categories(
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL
    );
`).run();

db.prepare(`
    UPDATE categories
    SET name = ? 
    WHERE name = ?;
    `).run('Everyday Items' ,'Wallet');

const electronics = db.prepare(`
    SELECT id FROM categories WHERE name = ?;
    `).get('Electronics');

if (electronics === undefined) {
    db.prepare(`
        INSERT INTO categories (name) VALUES (?);
    `).run('Electronics');
}

const other = db.prepare(`
    SELECT id FROM categories WHERE name = ?;
`).get('Other');

if (other === undefined) {
    db.prepare(`
        INSERT INTO categories (name) VALUES (?);
    `).run('Other');
}

db.prepare(`
    CREATE TABLE IF NOT EXISTS LOCATION(
        id INTEGER PRIMARY KEY,
        address TEXT NOT NULL UNIQUE
    );
    `).run();

db.prepare(`
    CREATE TABLE IF NOT EXISTS ITEM(
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        type TEXT NOT NULL CHECK(type IN('lost','found')),
        user_id INTEGER NOT NULL REFERENCES users(id),
        category_id INTEGER NOT NULL REFERENCES categories(id),
        location_id INTEGER NOT NULL REFERENCES location(id)
    );
    `).run();

db.prepare(`
    INSERT OR IGNORE INTO LOCATION (address)
    VALUES (?),(?),(?),(?),(?),(?),(?);
    `).run(
        'Building A',
        'Building B',
        'Building C',
        'Building D',
        'Building T',
        'Building L',
        'Building T'
        
    )

export default db;