import bcrypt from 'bcryptjs'; import {PrismaClient} from '@prisma/client'; const db=new PrismaClient();
const email=process.env.ADMIN_EMAIL,password=process.env.ADMIN_PASSWORD;
if(!email||!password||password.length<12) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ chars) in .env');
await db.user.upsert({where:{email:email.toLowerCase()},update:{password:await bcrypt.hash(password,12),role:'ADMIN'},create:{email:email.toLowerCase(),password:await bcrypt.hash(password,12),nickname:'Arena Admin',role:'ADMIN'}});
console.log('Admin account ready'); await db.$disconnect();
