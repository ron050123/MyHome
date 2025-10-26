// scripts/check_inspections_table.js
// Run with: node scripts/check_inspections_table.js
// This script verifies the inspections table exists and shows its structure

const db = require('../database');

console.log('\n🔍 Checking inspections table...\n');

// Get table schema
db.all(`SELECT sql FROM sqlite_master WHERE type='table' AND name='inspections'`, [], (err, rows) => {
    if (err) {
        console.error('❌ Error checking table:', err);
        process.exit(1);
    }

    if (!rows || rows.length === 0) {
        console.error('❌ Inspections table does not exist!');
        console.log('💡 The table should be created automatically when the server starts.');
        process.exit(1);
    }

    console.log('✅ Inspections table exists!');
    console.log('\n📋 Table Schema:');
    console.log(rows[0].sql);
    console.log('\n');

    // Check if there are any bookings
    db.all('SELECT COUNT(*) as count FROM inspections', [], (err, rows) => {
        if (err) {
            console.error('❌ Error counting bookings:', err);
            process.exit(1);
        }

        const count = rows[0].count;
        console.log(`📊 Total bookings in database: ${count}`);

        if (count > 0) {
            // Show recent bookings
            db.all(`
        SELECT 
          i.id,
          i.property_id,
          i.full_name,
          i.email,
          i.start_time,
          i.created_at
        FROM inspections i
        ORDER BY i.created_at DESC
        LIMIT 5
      `, [], (err, bookings) => {
                if (err) {
                    console.error('❌ Error fetching bookings:', err);
                } else {
                    console.log('\n📅 Recent bookings:');
                    bookings.forEach(b => {
                        console.log(`  - ID ${b.id}: ${b.full_name} (${b.email}) - Property ${b.property_id}`);
                        console.log(`    Time: ${b.start_time}`);
                        console.log(`    Created: ${b.created_at}`);
                    });
                }
                console.log('\n✅ Database check complete!\n');
                process.exit(0);
            });
        } else {
            console.log('\n💡 No bookings yet. Book an inspection to test!\n');
            process.exit(0);
        }
    });
});

