const { Pool, types } = require('pg');

// Parse PostgreSQL BIGINT (COUNT(*)) and NUMERIC/DECIMAL into JS numbers
types.setTypeParser(20, (val) => (val === null ? null : parseInt(val, 10)));
types.setTypeParser(1700, (val) => (val === null ? null : parseFloat(val)));

/**
 * Translates T-SQL style queries used by Express controllers into PostgreSQL queries.
 */
function translateSql(rawSql, inputs) {
  let sql = rawSql.trim();

  // 1. Built-in functions
  sql = sql.replace(/\bGETDATE\s*\(\s*\)/gi, 'NOW()');
  sql = sql.replace(/\bDB_NAME\s*\(\s*\)/gi, 'current_database()');

  // 2. TOP N -> LIMIT N (if present at start of SELECT)
  const topMatch = sql.match(/^SELECT\s+TOP\s+(\d+)\s+/i);
  let limitClause = '';
  if (topMatch) {
    limitClause = ` LIMIT ${topMatch[1]}`;
    sql = sql.replace(/^SELECT\s+TOP\s+(\d+)\s+/i, 'SELECT ');
  }

  // 3. OUTPUT INSERTED.col1, INSERTED.col2 / OUTPUT INSERTED.* -> RETURNING col1, col2 / * (at end of statement)
  let returningClause = '';
  const outputMatch = sql.match(/\bOUTPUT\s+([\s\S]+?)(?=\s+(?:VALUES|WHERE|SELECT)\b|\s*;?\s*$)/i);
  if (outputMatch && /\bINSERTED\./i.test(outputMatch[1])) {
    const cleanedCols = outputMatch[1].replace(/\bINSERTED\./gi, '').trim();
    returningClause = ` RETURNING ${cleanedCols}`;
    sql = sql.replace(/\bOUTPUT\s+[\s\S]+?(?=\s+(?:VALUES|WHERE|SELECT)\b|\s*;?\s*$)/i, '');
  }

  // 4. Case-insensitive LIKE -> ILIKE in PostgreSQL
  sql = sql.replace(/\bLIKE\b/gi, 'ILIKE');

  // 5. Strip trailing semicolon before appending RETURNING/LIMIT
  sql = sql.replace(/;\s*$/, '');
  if (limitClause && !/\bLIMIT\s+\d+/i.test(sql)) {
    sql += limitClause;
  }
  if (returningClause) {
    sql += returningClause;
  }

  // 6. Named @param -> $1, $2, ...
  const values = [];
  const paramIndexMap = new Map();
  sql = sql.replace(/@([a-zA-Z_][a-zA-Z0-9_]*)/g, (match, name) => {
    if (!paramIndexMap.has(name)) {
      const val = Object.prototype.hasOwnProperty.call(inputs, name) ? inputs[name] : null;
      values.push(val);
      paramIndexMap.set(name, values.length);
    }
    return `$${paramIndexMap.get(name)}`;
  });

  return { text: sql, values };
}

class PgRequestAdapter {
  constructor(pgPool) {
    this.pgPool = pgPool;
    this.inputs = {};
  }

  input(name, typeOrVal, maybeVal) {
    this.inputs[name] = maybeVal !== undefined ? maybeVal : typeOrVal;
    return this;
  }

  async query(rawSql) {
    const { text, values } = translateSql(rawSql, this.inputs);
    const res = await this.pgPool.query(text, values);
    return {
      recordset: res.rows || [],
      rowsAffected: [res.rowCount || 0],
    };
  }
}

function createPgPool(connectionString) {
  const pgPool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });

  return {
    _isPostgres: true,
    _pgPool: pgPool,
    request: () => new PgRequestAdapter(pgPool),
    end: () => pgPool.end(),
  };
}

module.exports = { createPgPool, translateSql };
