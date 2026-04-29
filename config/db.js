const { db } = require('../firebaseAdmin');
const collections = require('../database/firestoreCollections');

const getCollection = (collectionName) => {
  return db.collection(collectionName);
};

module.exports = {
  getCollection,
  db,
};