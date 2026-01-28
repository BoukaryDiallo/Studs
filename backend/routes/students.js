const express = require('express');
const router = express.Router();
const db = require('../db');

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

function validate(body) {
  const { nom, prenom, age, telephone, sexe } = body;
  const errors = [];

  if (!nom || !prenom) {
    errors.push('Le nom et le prénom sont obligatoires');
  }

  if (age !== undefined && age !== null) {
    const ageNum = Number(age);
    if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 150) {
      errors.push('L\'âge doit être un entier entre 1 et 150');
    }
  }

  if (sexe !== undefined && sexe !== null && !['M', 'F', 'Masculin', 'Feminin'].includes(sexe)) {
    errors.push('Le sexe doit être "M", "F", "Masculin" ou "Feminin"');
  }

  if (telephone !== undefined && telephone !== null && telephone !== '') {
    if (!/^\+?[\d\s\-]{6,20}$/.test(telephone)) {
      errors.push('Format de téléphone invalide');
    }
  }

  return errors;
}

router.get('/', asyncHandler(async (req, res) => {
  const sql = 'SELECT * FROM students ORDER BY created_at DESC';
  const [results] = await db.promise().execute(sql);
  res.json(results);
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const sql = 'SELECT * FROM students WHERE id = ?';
  const [results] = await db.promise().execute(sql, [req.params.id]);

  if (results.length === 0) {
    return res.status(404).json({ message: 'Étudiant non trouvé' });
  }
  res.json(results[0]);
}));

router.post('/', asyncHandler(async (req, res) => {
  const errors = validate(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join('. ') });
  }

  const { nom, prenom, age, telephone, sexe } = req.body;
  const sql = 'INSERT INTO students (nom, prenom, age, telephone, sexe) VALUES (?, ?, ?, ?, ?)';
  const [result] = await db.promise().execute(sql, [nom, prenom, age ?? null, telephone ?? null, sexe ?? null]);

  res.status(201).json({ id: result.insertId, nom, prenom, age, telephone, sexe });
}));

router.put('/:id', asyncHandler(async (req, res) => {
  const errors = validate(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join('. ') });
  }

  const { nom, prenom, age, telephone, sexe } = req.body;
  const sql = 'UPDATE students SET nom = ?, prenom = ?, age = ?, telephone = ?, sexe = ? WHERE id = ?';
  const [result] = await db.promise().execute(sql, [nom, prenom, age ?? null, telephone ?? null, sexe ?? null, req.params.id]);

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: 'Étudiant non trouvé' });
  }
  res.json({ message: 'Étudiant modifié avec succès' });
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  const sql = 'DELETE FROM students WHERE id = ?';
  const [result] = await db.promise().execute(sql, [req.params.id]);

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: 'Étudiant non trouvé' });
  }
  res.json({ message: 'Étudiant supprimé avec succès' });
}));

module.exports = router;
