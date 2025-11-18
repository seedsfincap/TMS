// const { Sequelize } = require("sequelize");
// const {DATABASE_DIALECT, DATABASE_HOST, DATABASE_PASSWORD, DATABASE_USER, DATABASE_NAME } = require("./ENV_CONFIG");


// const DATABASE = new Sequelize(
//   DATABASE_NAME,
//   DATABASE_USER,
//   DATABASE_PASSWORD,
//   {
//     host: DATABASE_HOST,
//     dialect: DATABASE_DIALECT,
//     logging: false, // set true if you want SQL logs
//   }
// );


// module.exports = DATABASE;




const { Sequelize, Model } = require("sequelize");
const { DATABASE_DIALECT, DATABASE_HOST, DATABASE_PASSWORD, DATABASE_USER, DATABASE_NAME } = require("./ENV_CONFIG");

// Initialize Sequelize
const DATABASE = new Sequelize(DATABASE_NAME, DATABASE_USER, DATABASE_PASSWORD, {
  host: DATABASE_HOST,
  dialect: DATABASE_DIALECT,
  logging: false, // set true if you want SQL logs

  define: {
    freezeTableName: true, // Use exact table names
    timestamps: true,
    paranoid: true, // Enable soft deletes instead of real deletes
  },
  sync: {
    force: false, // Never allow dropping tables
    alter: false, // Never allow auto-alter
  },
});

// Safe sync method
DATABASE.safeSync = async function () {
  console.log("Safe sync: Tables will not be dropped or altered.");
  await DATABASE.sync({ force: false, alter: false });
};

// Prevent accidental deletes globally
// Override the default destroy method to require explicit force:true
Model.prototype.destroy = async function (options = {}) {
  if (!options.force) {
    throw new Error(
      "Direct deletion of records is disabled. Use `force: true` explicitly to delete."
    );
  }
  return Model.prototype.destroy.__proto__.apply(this, arguments);
};

// Prevent raw queries that drop tables or database
const dangerousKeywords = ["DROP TABLE", "DROP DATABASE", "TRUNCATE"];
const originalQuery = DATABASE.query.bind(DATABASE);
// DATABASE.query = async function (sql, options) {
//   console.log("Query:", sql?.query);
//   const upperSQL = sql?.query?.toUpperCase();
//   if (dangerousKeywords.some((kw) => upperSQL.includes(kw))) {
//     throw new Error(`Dangerous operation blocked: "${sql}"`);
//   }
//   return originalQuery(sql, options);
// };

module.exports = DATABASE;
