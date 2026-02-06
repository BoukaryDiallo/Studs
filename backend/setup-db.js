require('dotenv').config();

const mysql = require('mysql2');

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

async function setup() {
  // connexion database
  const raw = mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    multipleStatements: true,
  });
  const conn = raw.promise();

  console.log('MySQL ok');

  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
  await conn.query(`USE \`${DB_NAME}\``);
  console.log(`Database "${DB_NAME}" prête`);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nom VARCHAR(100) NOT NULL,
      prenom VARCHAR(100) NOT NULL,
      age INT,
      telephone VARCHAR(20),
      sexe VARCHAR(10),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('Table "students" ok');

  await conn.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nom VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('Table "users" ok');

  // données de test seulement si la tableest vide
  const [rows] = await conn.query('SELECT COUNT(*) as total FROM students');
  if (rows[0].total === 0) {
    await conn.query(`
      INSERT INTO students (nom, prenom, age, telephone, sexe) VALUES
      ('Diallo', 'Amadou', 22, '70123456', 'Masculin'),
      ('Traore', 'Fatoumata', 20, '76543210', 'Feminin'),
      ('Ouedraogo', 'Ibrahim', 24, '71112233', 'Masculin')
    `);
    console.log('Données de test insérées');
  } else {
    console.log('Données déjà présentes, skip');
  }

  raw.end();
  console.log('Setup terminé !');
}

setup().catch((err) => {
  console.error('Erreur setup :', err.message);
  process.exit(1);
});
