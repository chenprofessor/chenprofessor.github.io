const sqlite3 = require('sqlite3').verbose();

// 创建数据库连接
const db = new sqlite3.Database('sanguo.db', (err) => {
    if (err) {
        console.error('数据库连接错误:', err.message);
    } else {
        console.log('成功连接到SQLite数据库');
        createTables();
    }
});

// 创建表结构
function createTables() {
    // 创建人物表
    db.run(`
        CREATE TABLE IF NOT EXISTS characters (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE NOT NULL,
            also_known_as TEXT,
            description TEXT,
            period TEXT,
            affiliation TEXT
        )
    `, (err) => {
        if (err) {
            console.error('创建characters表错误:', err.message);
        } else {
            console.log('characters表创建成功');
        }
    });

    // 创建人物关系表
    db.run(`
        CREATE TABLE IF NOT EXISTS relationships (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER,
            type TEXT,
            related_character_name TEXT,
            description TEXT,
            FOREIGN KEY (character_id) REFERENCES characters(id)
        )
    `, (err) => {
        if (err) {
            console.error('创建relationships表错误:', err.message);
        } else {
            console.log('relationships表创建成功');
        }
    });

    // 创建主要事迹表
    db.run(`
        CREATE TABLE IF NOT EXISTS achievements (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER,
            content TEXT,
            FOREIGN KEY (character_id) REFERENCES characters(id)
        )
    `, (err) => {
        if (err) {
            console.error('创建achievements表错误:', err.message);
        } else {
            console.log('achievements表创建成功');
        }
    });

    // 关闭数据库连接
    db.close((err) => {
        if (err) {
            console.error('关闭数据库连接错误:', err.message);
        } else {
            console.log('数据库连接已关闭');
            console.log('SQLite数据库和表结构创建完成！');
        }
    });
}