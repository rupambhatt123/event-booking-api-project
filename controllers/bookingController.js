const db = require('../config/db');

exports.createBooking = (req, res) => {
  const { event_id } = req.body;
  const user_id = req.user.id;

  db.query(
    'INSERT INTO bookings (user_id, event_id) VALUES (?, ?)',
    [user_id, event_id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.status(201).json({ booking_id: result.insertId });
    }
  );
};

exports.getMyBookings = (req, res) => {
  const user_id = req.user.id;

  db.query(
    'SELECT b.id, e.name, e.date, e.location FROM bookings b JOIN events e ON b.event_id = e.id WHERE b.user_id = ?',
    [user_id],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
};
