// eslint-disable-next-line no-unused-vars
export default (err, req, res, next) => {
  console.error(`ERROR ===> ${err.message}`);
  res.status(500).json({ error: 'Interner Serverfehler' });
};
