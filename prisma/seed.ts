import prisma from '../src/prisma';
import { hashPassword } from '../src/utils/password.util';

async function main() {
  console.log('Seeding database...');

  // Clear existing users
  await prisma.user.deleteMany({});

  // Create test users with hashed passwords
  const hashedPassword1 = await hashPassword('passwordTest1');
  const hashedPassword2 = await hashPassword('passwordTest2');

  const user1 = await prisma.user.create({
    data: {
      email: 'oliver@test.com',
      password: hashedPassword1,
      name: 'Oliver',
      role: 'user',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'monica@test.com',
      password: hashedPassword2,
      name: 'Monica',
      role: 'user',
    },
  });

  console.log('✓ Seeded users:');
  console.log(`  - ${user1.email} (password: password123)`);
  console.log(`  - ${user2.email} (password: password456)`);
}

main()
  .then(() => {
    console.log('✓ Seeding complete');
    process.exit(0);
  })
  .catch((e) => {
    console.error('✗ Seeding failed:', e);
    process.exit(1);
  });
