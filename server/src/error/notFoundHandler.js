export default (req, res) => {
  console.error(`NOT FOUND ===> ${req.originalUrl}`);
  res.status(404).json({ error: `${req.originalUrl} nicht gefunden` });
};
