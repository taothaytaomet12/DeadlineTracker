const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

const COLLECTION_NAME = 'deadlines';

async function readDeadlinesFromDB() {
  const db = getDB();
  return await db.collection(COLLECTION_NAME).find({}).toArray();
}

async function createDeadline(deadlineData) {
  const db = getDB();

  const deadlines = await db.collection(COLLECTION_NAME).find({}).toArray();
  const newId = deadlines.length
    ? Math.max(...deadlines.map(item => Number(item.id) || 0)) + 1
    : 1;

  const newDeadline = {
    id: newId,
    ...deadlineData,
    created_at: new Date().toISOString()
  };

  await db.collection(COLLECTION_NAME).insertOne(newDeadline);
  return newDeadline;
}

async function updateDeadlineById(id, payload) {
  const db = getDB();

  const existing = await db.collection(COLLECTION_NAME).findOne({ id: Number(id) });
  if (!existing) return null;

  const updated = {
    ...existing,
    ...payload
  };

  await db.collection(COLLECTION_NAME).updateOne(
    { id: Number(id) },
    { $set: updated }
  );

  return updated;
}

async function deleteDeadlineById(id) {
  const db = getDB();

  const existing = await db.collection(COLLECTION_NAME).findOne({ id: Number(id) });
  if (!existing) return null;

  await db.collection(COLLECTION_NAME).deleteOne({ id: Number(id) });
  return existing;
}

module.exports = {
  readDeadlinesFromDB,
  createDeadline,
  updateDeadlineById,
  deleteDeadlineById
};