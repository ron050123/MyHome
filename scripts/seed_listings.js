// scripts/seed_listings.js
// Manual seeding script - Run with: node scripts/seed_listings.js
const db = require("../database");

// Import seed data from centralized data file
const baseRows = require("./seed_listings_data");

console.log("🌱 Starting manual database seed...");

// All property data is now in seed_listings_data.js
const rows = baseRows;

db.serialize(() => {
  // 1) Clear old data
  db.run("DELETE FROM listings", [], (err) => {
    if (err) console.error("Error clearing listings:", err.message);
    else console.log("🗑️  Cleared listings table before seeding");
  });

  // 2) Insert fresh
  const stmt = db.prepare(`
    INSERT INTO listings
      (status,address,suburb,postcode,state,price,bedrooms,bathrooms,carspaces,type,image,images)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
  `);

  rows.forEach((r) => {
    const imagesJson = JSON.stringify(r[11] || []);
    stmt.run([...r.slice(0, 11), imagesJson]);
  });

  stmt.finalize((err) => {
    if (err) console.error("Seed insert failed:", err);
    else console.log(`✅ Inserted ${rows.length} listings (all NSW)`);
    process.exit(0);
  });
});
