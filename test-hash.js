const bcrypt = require('bcryptjs');

async function testHash() {
    // First, create a hash
    const password = 'admin123';
    const hash = await bcrypt.hash(password, 10);
    console.log('Generated hash:', hash);

    // Then verify it immediately
    const isValid = await bcrypt.compare(password, hash);
    console.log('Verification result:', isValid);
}

testHash();