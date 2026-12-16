const { getPool, sql } = require('../config/db');
const { isPositiveInt, isValidDate } = require('../middleware/validate');

exports.getEvents = async (req, res) => {
  try {
    const pool = await getPool();
    const query = `
      SELECT e.*,
             (SELECT COUNT(*) FROM EventRegistrations er WHERE er.event_id = e.event_id) AS registered_count,
             CASE 
               WHEN EXISTS(SELECT 1 FROM EventRegistrations er WHERE er.event_id = e.event_id AND er.user_id = @userId) 
               THEN 1 ELSE 0 
             END AS is_user_registered
      FROM CampusEvents e
      ORDER BY e.event_date ASC
    `;

    const result = await pool.request()
      .input('userId', sql.Int, req.user.user_id)
      .query(query);

    return res.json({ success: true, count: result.recordset.length, events: result.recordset });
  } catch (err) {
    console.error('getEvents error:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve events.', error: err.message });
  }
};

exports.getEventById = async (req, res) => {
  const { id } = req.params;
  try {
    const pool = await getPool();
    const eventRes = await pool.request()
      .input('id', sql.Int, id)
      .input('userId', sql.Int, req.user.user_id)
      .query(`
        SELECT e.*,
               (SELECT COUNT(*) FROM EventRegistrations er WHERE er.event_id = e.event_id) AS registered_count,
               CASE 
                 WHEN EXISTS(SELECT 1 FROM EventRegistrations er WHERE er.event_id = e.event_id AND er.user_id = @userId) 
                 THEN 1 ELSE 0 
               END AS is_user_registered
        FROM CampusEvents e
        WHERE e.event_id = @id
      `);

    if (eventRes.recordset.length === 0) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const attendees = await pool.request()
      .input('id', sql.Int, id)
      .query(`
        SELECT er.registered_at, u.user_id, u.university_id, u.full_name, u.email, d.department_code
        FROM EventRegistrations er
        INNER JOIN Users u ON er.user_id = u.user_id
        LEFT JOIN Departments d ON u.department_id = d.department_id
        WHERE er.event_id = @id
        ORDER BY er.registered_at ASC
      `);

    return res.json({
      success: true,
      event: {
        ...eventRes.recordset[0],
        attendees: attendees.recordset
      }
    });
  } catch (err) {
    console.error('getEventById error:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve event.', error: err.message });
  }
};

exports.createEvent = async (req, res) => {
  const { title, description, organizer, event_date, venue, capacity = 100, banner_url } = req.body;

  if (!title || !description || !organizer || !event_date || !venue) {
    return res.status(400).json({ success: false, message: 'Title, description, organizer, date, and venue are required.' });
  }
  if (!isValidDate(event_date)) {
    return res.status(400).json({ success: false, message: 'Invalid event date.' });
  }
  if (!isPositiveInt(capacity)) {
    return res.status(400).json({ success: false, message: 'Capacity must be a positive integer.' });
  }

  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('title', sql.NVarChar, String(title).trim())
      .input('desc', sql.NVarChar, String(description).trim())
      .input('org', sql.NVarChar, String(organizer).trim())
      .input('date', sql.DateTime, new Date(event_date))
      .input('venue', sql.NVarChar, String(venue).trim())
      .input('cap', sql.Int, parseInt(capacity, 10))
      .input('banner', sql.NVarChar, banner_url || null)
      .input('creator', sql.Int, req.user.user_id)
      .query(`
        INSERT INTO CampusEvents (title, description, organizer, event_date, venue, capacity, banner_url, created_by)
        OUTPUT INSERTED.*
        VALUES (@title, @desc, @org, @date, @venue, @cap, @banner, @creator);
      `);

    return res.status(201).json({ success: true, message: 'Campus event created.', event: result.recordset[0] });
  } catch (err) {
    console.error('createEvent error:', err);
    return res.status(500).json({ success: false, message: 'Failed to create event.', error: err.message });
  }
};

exports.registerEvent = async (req, res) => {
  const { id } = req.params;
  if (!isPositiveInt(id)) {
    return res.status(400).json({ success: false, message: 'Invalid event ID.' });
  }
  const eventId = parseInt(id, 10);
  try {
    const pool = await getPool();

    const checkRes = await pool.request()
      .input('id', sql.Int, eventId)
      .query(`
        SELECT capacity, status,
               (SELECT COUNT(*) FROM EventRegistrations WHERE event_id = @id) AS current_count
        FROM CampusEvents WHERE event_id = @id
      `);

    if (checkRes.recordset.length === 0) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const existing = await pool.request()
      .input('eid', sql.Int, eventId)
      .input('uid', sql.Int, req.user.user_id)
      .query('SELECT registration_id FROM EventRegistrations WHERE event_id = @eid AND user_id = @uid');

    if (existing.recordset.length > 0) {
      return res.json({ success: true, message: 'Already registered for this event.' });
    }

    const { capacity, status, current_count } = checkRes.recordset[0];
    if (status && status !== 'Upcoming' && status !== 'Ongoing') {
      return res.status(400).json({ success: false, message: `Cannot register for a ${status} event.` });
    }
    if (Number(current_count) >= Number(capacity)) {
      return res.status(400).json({ success: false, message: 'Event registration is full.' });
    }

    await pool.request()
      .input('eid', sql.Int, eventId)
      .input('uid', sql.Int, req.user.user_id)
      .query('INSERT INTO EventRegistrations (event_id, user_id) VALUES (@eid, @uid)');

    return res.json({ success: true, message: 'Registered for event successfully.' });
  } catch (err) {
    console.error('registerEvent error:', err);
    return res.status(500).json({ success: false, message: 'Failed to register for event.', error: err.message });
  }
};

exports.unregisterEvent = async (req, res) => {
  const { id } = req.params;
  if (!isPositiveInt(id)) {
    return res.status(400).json({ success: false, message: 'Invalid event ID.' });
  }
  try {
    const pool = await getPool();
    const delRes = await pool.request()
      .input('eid', sql.Int, parseInt(id, 10))
      .input('uid', sql.Int, req.user.user_id)
      .query('DELETE FROM EventRegistrations WHERE event_id = @eid AND user_id = @uid');

    if (delRes.rowsAffected && delRes.rowsAffected[0] === 0) {
      return res.status(404).json({ success: false, message: 'Registration not found.' });
    }

    return res.json({ success: true, message: 'Registration cancelled.' });
  } catch (err) {
    console.error('unregisterEvent error:', err);
    return res.status(500).json({ success: false, message: 'Failed to cancel registration.', error: err.message });
  }
};
