import sqlite3
import sys

print("开始执行数据库创建脚本...")
print(f"Python版本: {sys.version}")
print("正在连接数据库...")

# 连接到SQLite数据库（如果不存在则创建）
conn = sqlite3.connect('sanguo.db')
cursor = conn.cursor()
print("数据库连接成功")

# 创建人物表
cursor.execute('''
CREATE TABLE IF NOT EXISTS characters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    also_known_as TEXT,
    description TEXT,
    period TEXT,
    affiliation TEXT
)
''')

# 创建人物关系表
cursor.execute('''
CREATE TABLE IF NOT EXISTS relationships (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    character_id INTEGER,
    type TEXT,
    related_character_name TEXT,
    description TEXT,
    FOREIGN KEY (character_id) REFERENCES characters(id)
)
''')

# 创建主要事迹表
cursor.execute('''
CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    character_id INTEGER,
    content TEXT,
    FOREIGN KEY (character_id) REFERENCES characters(id)
)
''')

# 提交更改并关闭连接
conn.commit()
conn.close()

print("SQLite数据库和表结构创建成功！")