/**
 * Seed script — สร้างข้อมูลตัวอย่างครบชุดใน MongoDB
 * รัน: npm run seed
 */

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const User     = require('./models/User');
const Menu     = require('./models/Menu');
const Category = require('./models/Category');

const CATEGORIES = [
  'อาหารเช้า','อาหารกลางวัน','อาหารเย็น',
  'ของหวาน','เครื่องดื่ม','อาหารคลีน','มังสวิรัติ',
];

const MENUS = [
  {
    title: 'ผัดกะเพราหมูสับ', category: 'อาหารกลางวัน',
    budget: 30, time: 15, image: '🍛',
    ingredients: 'หมูสับ 100g\nกระเทียม 3 กลีบ\nพริกขี้หนู 5 เม็ด\nใบกะเพรา 1 กำมือ\nน้ำมันหอย 1 ช้อนโต๊ะ\nซีอิ๊วขาว 1 ช้อนโต๊ะ\nน้ำตาล 1 ช้อนชา\nน้ำมันพืช 2 ช้อนโต๊ะ',
    instructions: '1. ตั้งกระทะบนไฟแรง ใส่น้ำมัน\n2. ผัดกระเทียมและพริกให้หอม\n3. ใส่หมูสับ ผัดจนสุกและแห้ง\n4. ปรุงรสด้วยน้ำมันหอย ซีอิ๊ว น้ำตาล\n5. ใส่ใบกะเพรา ผัดให้เข้ากัน ปิดไฟ\n6. เสิร์ฟกับข้าวสวยและไข่ดาว',
    userIndex: 1, likeIndexes: [2, 3, 4], savedIndexes: [2],
    comments: [
      { userIndex: 2, text: 'อร่อยมากเลยค่ะ ทำตามแล้วได้ผลดีมาก! 🔥' },
      { userIndex: 3, text: 'เพิ่มพริกอีกนิดนึง เผ็ดกำลังดีเลยครับ' },
    ],
  },
  {
    title: 'มาม่าต้มยำกุ้ง', category: 'อาหารเย็น',
    budget: 25, time: 10, image: '🍜',
    ingredients: 'มาม่าต้มยำ 1 ซอง\nกุ้งแช่แข็ง 3 ตัว\nเห็ดฟาง 3 ดอก\nผักชี 2 ต้น\นมะนาว ½ ลูก\nน้ำ 300ml',
    instructions: '1. ต้มน้ำให้เดือดในหม้อเล็ก\n2. ใส่ซองปรุงรสและซองน้ำซุป\n3. ใส่กุ้งและเห็ดฟาง รอให้สุก 2 นาที\n4. ใส่เส้นมาม่า ต้มอีก 3 นาที\n5. ตักใส่ชาม บีบมะนาว โรยผักชี',
    userIndex: 1, likeIndexes: [2, 4], savedIndexes: [2, 4],
    comments: [],
  },
  {
    title: 'ข้าวผัดไข่', category: 'อาหารเช้า',
    budget: 20, time: 10, image: '🍳',
    ingredients: 'ข้าวสวย 1 ถ้วย\nไข่ไก่ 2 ฟอง\nซีอิ๊วขาว 1 ช้อนโต๊ะ\nซีอิ๊วดำ ½ ช้อนชา\nน้ำมันพืช 2 ช้อนโต๊ะ\nต้นหอม 2 ต้น\nหัวหอม ¼ หัว',
    instructions: '1. ตั้งกระทะ ใส่น้ำมัน รอร้อน\n2. ผัดหัวหอมให้นุ่ม\n3. ตอกไข่ลง คนให้สุกครึ่งหนึ่ง\n4. ใส่ข้าวสวย ผัดให้เข้ากันกับไข่\n5. ปรุงรสด้วยซีอิ๊ว คนให้ทั่ว\n6. ใส่ต้นหอม ผัดอีกครั้ง เสิร์ฟร้อนๆ',
    userIndex: 2, likeIndexes: [1, 3], savedIndexes: [1],
    comments: [
      { userIndex: 1, text: 'ง่ายและอิ่มมากเลยครับ ขอบคุณนะ' },
    ],
  },
  {
    title: 'ไข่เจียวหมูสับ', category: 'อาหารเช้า',
    budget: 25, time: 15, image: '🥚',
    ingredients: 'ไข่ไก่ 3 ฟอง\nหมูสับ 50g\nซีอิ๊วขาว 1 ช้อนโต๊ะ\nพริกไทยป่น ½ ช้อนชา\nน้ำมันพืช 3 ช้อนโต๊ะ\nต้นหอม 1 ต้น',
    instructions: '1. ตีไข่ใส่ชาม\n2. ใส่ซีอิ๊ว พริกไทย ต้นหอมหั่น\n3. ใส่หมูสับ คนให้เข้ากัน\n4. เทน้ำมันลงกระทะมากหน่อย รอร้อนจัด\n5. เทส่วนผสมไข่ลง รอให้ขอบแข็ง\n6. พลิกกลับ ทอดให้เหลืองสวย',
    userIndex: 3, likeIndexes: [1, 2, 4], savedIndexes: [4],
    comments: [
      { userIndex: 2, text: 'ฟูมากเลย เคล็ดลับคือกระทะร้อนพอดี 👌' },
      { userIndex: 4, text: 'ทำกินทุกเช้าเลยอ่า อร่อยง่ายมาก' },
    ],
  },
  {
    title: 'สปาเก็ตตี้ซีอิ๊ว', category: 'อาหารเย็น',
    budget: 35, time: 20, image: '🍝',
    ingredients: 'สปาเก็ตตี้ 100g\nซีอิ๊วดำ 2 ช้อนโต๊ะ\nหมูยอ 50g\nไข่ดาว 1 ฟอง\nพริกแดง 2 เม็ด\nกระเทียม 3 กลีบ\nน้ำมันพืช 2 ช้อนโต๊ะ\nน้ำ 500ml (ต้มเส้น)',
    instructions: '1. ต้มน้ำใส่เกลือ ต้มสปาเก็ตตี้ 8 นาที\n2. พักเส้น ราดน้ำมันนิดหน่อยกันติด\n3. ผัดกระเทียมและพริกในกระทะ\n4. ใส่หมูยอ ผัดให้หอม\n5. ใส่สปาเก็ตตี้ คลุกกับซีอิ๊วดำ\n6. วางไข่ดาวด้านบน เสิร์ฟร้อนๆ',
    userIndex: 4, likeIndexes: [1, 3], savedIndexes: [1, 3],
    comments: [],
  },
  {
    title: 'สมูทตี้กล้วยนม', category: 'เครื่องดื่ม',
    budget: 20, time: 5, image: '🥤',
    ingredients: 'กล้วยหอม 2 ลูก\nนมสด 200ml\nน้ำผึ้ง 1 ช้อนโต๊ะ\nน้ำแข็ง 1 ถ้วย\nโยเกิร์ตรสธรรมชาติ 2 ช้อนโต๊ะ (optional)',
    instructions: '1. ปอกกล้วย หักเป็นชิ้นๆ\n2. ใส่กล้วย นมสด น้ำผึ้ง น้ำแข็งลงในเครื่องปั่น\n3. ปั่นจนเนียน ประมาณ 30 วินาที\n4. ชิมรส ถ้าหวานน้อยเพิ่มน้ำผึ้ง\n5. เทใส่แก้ว เสิร์ฟทันที',
    userIndex: 1, likeIndexes: [2, 3, 4], savedIndexes: [3, 4],
    comments: [
      { userIndex: 3, text: 'เพิ่ม peanut butter ด้วยยิ่งอร่อยเลยค่ะ 🥜' },
    ],
  },
  {
    title: 'โจ๊กหมูสับ', category: 'อาหารเช้า',
    budget: 25, time: 20, image: '🍚',
    ingredients: 'ข้าวสวย 1 ถ้วย\nหมูสับ 80g\nน้ำเปล่า 600ml\nกระเทียมเจียว 1 ช้อนโต๊ะ\nขิงสด 5 แว่น\nซีอิ๊วขาว น้ำปลา\nพริกไทยป่น ต้นหอม ผักชี',
    instructions: '1. ต้มน้ำ ใส่ขิงสด\n2. ใส่ข้าวสวย ต้มด้วยไฟกลางจนข้าวเปื่อย\n3. ปั้นหมูสับเป็นก้อนเล็กๆ ใส่ลงหม้อ\n4. ต้มต่อจนหมูสุก ปรุงรสด้วยซีอิ๊ว น้ำปลา\n5. ตักใส่ชาม โรยกระเทียมเจียว ต้นหอม ผักชี',
    userIndex: 2, likeIndexes: [1, 4], savedIndexes: [1],
    comments: [
      { userIndex: 4, text: 'กินตอนเช้าหนาวๆ อบอุ่นมากเลย ☕' },
    ],
  },
  {
    title: 'ยำวุ้นเส้น', category: 'อาหารกลางวัน',
    budget: 30, time: 15, image: '🥗',
    ingredients: 'วุ้นเส้น 1 ก้อน\nหมูสับ 50g\nกุ้ง 5 ตัว\nหอมแดง 3 หัว\nพริกสด 3 เม็ด\nมะนาว 1 ลูก\nน้ำปลา น้ำตาล\nผักชี ต้นหอม\nเซเลอรี่ (optional)',
    instructions: '1. แช่วุ้นเส้นในน้ำร้อน 5 นาที ตัดให้สั้น\n2. ลวกหมูสับและกุ้งให้สุก พักไว้\n3. ผสมน้ำยำ: มะนาว น้ำปลา น้ำตาล พริก\n4. คลุกวุ้นเส้น หมู กุ้ง หอมแดง กับน้ำยำ\n5. โรยผักชี ต้นหอม คลุกให้เข้ากัน',
    userIndex: 3, likeIndexes: [1, 2], savedIndexes: [2],
    comments: [],
  },
  {
    title: 'ข้าวต้มปลาทู', category: 'อาหารเช้า',
    budget: 20, time: 15, image: '🐟',
    ingredients: 'ข้าวสวย 1 ถ้วย\nปลาทูต้มสุก 1 ตัว\nน้ำ 500ml\nขิงสด 3 แว่น\nซีอิ๊วขาว น้ำปลา\nพริกไทย ต้นหอม ผักชี\nกระเทียมเจียว',
    instructions: '1. ต้มน้ำกับขิงให้เดือด\n2. ใส่ข้าวสวย ต้มให้นุ่ม\n3. แกะเนื้อปลาทู ใส่ลงหม้อ\n4. ปรุงรสด้วยซีอิ๊ว น้ำปลา พริกไทย\n5. โรยกระเทียมเจียว ต้นหอม ผักชี',
    userIndex: 4, likeIndexes: [1, 2, 3], savedIndexes: [1, 2],
    comments: [
      { userIndex: 1, text: 'ประหยัดและอร่อยมากครับ ปลาทูตัวละ 10 บาท' },
      { userIndex: 2, text: 'เพิ่มขิงให้มากหน่อย ช่วยดับคาวได้ดีมากค่ะ' },
    ],
  },
  {
    title: 'น้ำมะนาวโซดา', category: 'เครื่องดื่ม',
    budget: 15, time: 5, image: '🍋',
    ingredients: 'มะนาว 2 ลูก\nน้ำตาลทราย 2 ช้อนโต๊ะ\nโซดา 1 กระป๋อง\nน้ำแข็ง\nเกลือ 1 หยิบมือ',
    instructions: '1. บีบมะนาวใส่แก้ว\n2. ใส่น้ำตาล เกลือ คนให้ละลาย\n3. ใส่น้ำแข็งให้เต็ม\n4. เติมโซดา คนเบาๆ\n5. ตกแต่งด้วยมะนาวฝาน เสิร์ฟทันที',
    userIndex: 2, likeIndexes: [1, 3, 4], savedIndexes: [3],
    comments: [],
  },
  {
    title: 'ผัดผักรวมไข่', category: 'อาหารคลีน',
    budget: 25, time: 10, image: '🥦',
    ingredients: 'บร็อคโคลี่ ½ ต้น\nแครอท ½ หัว\nข้าวโพดอ่อน 5 ฝัก\nไข่ไก่ 2 ฟอง\nกระเทียม 3 กลีบ\nซีอิ๊วขาว น้ำมันงา\nน้ำมันมะกอก 1 ช้อนโต๊ะ',
    instructions: '1. หั่นผักเป็นชิ้นพอดีคำ\n2. ตั้งกระทะ ใส่น้ำมันมะกอก\n3. ผัดกระเทียมให้หอม\n4. ใส่ผักที่แข็งก่อน แครอท บร็อคโคลี่\n5. ใส่ไข่ คนให้เข้ากัน\n6. ปรุงรสด้วยซีอิ๊ว น้ำมันงา',
    userIndex: 3, likeIndexes: [2, 4], savedIndexes: [2, 4],
    comments: [
      { userIndex: 4, text: 'อาหารคลีนแบบนี้ทำง่ายด้วย เหมาะมากเลย 💪' },
    ],
  },
  {
    title: 'แกงเขียวหวานเต้าหู้', category: 'มังสวิรัติ',
    budget: 35, time: 25, image: '🍲',
    ingredients: 'เต้าหู้ขาว 1 ก้อน\nพริกแกงเขียวหวาน 2 ช้อนโต๊ะ\nกะทิ 200ml\nมะเขือเปราะ 5 ลูก\nใบโหระพา\nน้ำตาลมะพร้าว น้ำปลา (หรือซีอิ๊ว)\nน้ำ 100ml',
    instructions: '1. ผัดพริกแกงกับหัวกะทิให้แตกมัน\n2. ใส่เต้าหู้ คลุกกับพริกแกง\n3. เติมกะทิและน้ำ รอเดือด\n4. ใส่มะเขือเปราะ ต้มให้นุ่ม\n5. ปรุงรสด้วยน้ำตาล น้ำปลา\n6. ใส่ใบโหระพา ปิดไฟ',
    userIndex: 4, likeIndexes: [1, 2, 3], savedIndexes: [1, 2, 3],
    comments: [
      { userIndex: 1, text: 'มังสวิรัติแต่อร่อยมากเลยครับ ไม่เสียใจเลยที่ลอง' },
      { userIndex: 2, text: 'เพิ่มเต้าหู้ทอดด้วยยิ่งอร่อย 😋' },
    ],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅  MongoDB connected');

  // Clear all
  await Promise.all([User.deleteMany(), Menu.deleteMany(), Category.deleteMany()]);
  console.log('🗑   Cleared old data');

  // ── Users ────────────────────────────────────────────────
  const users = await User.insertMany([
    { name: 'Admin',    email: 'admin@dorm.com', password: 'admin123', role: 'admin' },
    { name: 'น้องมิน', email: 'min@dorm.com',   password: 'pass123'  },
    { name: 'พิม',     email: 'pim@dorm.com',   password: 'pass123'  },
    { name: 'เฟิน',    email: 'fern@dorm.com',  password: 'pass123'  },
    { name: 'บิ๊ก',    email: 'big@dorm.com',   password: 'pass123'  },
  ]);
  // hash passwords manually since insertMany skips hooks
  for (const u of users) {
    const plain = u.role === 'admin' ? 'admin123' : 'pass123';
    const bcrypt = require('bcryptjs');
    u.password = await bcrypt.hash(plain, 12);
    await u.save();
  }
  console.log(`👥  ${users.length} users created`);

  // ── Categories ───────────────────────────────────────────
  for (let i = 0; i < CATEGORIES.length; i++) {
    await Category.create({ name: CATEGORIES[i], order: i });
  }
  console.log(`📂  ${CATEGORIES.length} categories created`);

  // ── Menus ────────────────────────────────────────────────
  // users[0]=Admin, users[1]=มิน, users[2]=พิม, users[3]=เฟิน, users[4]=บิ๊ก
  for (const m of MENUS) {
    const owner = users[m.userIndex];
    await Menu.create({
      title:        m.title,
      category:     m.category,
      budget:       m.budget,
      time:         m.time,
      image:        m.image,
      ingredients:  m.ingredients,
      instructions: m.instructions,
      userId:       owner._id,
      userName:     owner.name,
      likes:        m.likeIndexes.map(i => users[i]._id),
      saved:        m.savedIndexes.map(i => users[i]._id),
      comments:     m.comments.map(c => ({
        userId:   users[c.userIndex]._id,
        userName: users[c.userIndex].name,
        text:     c.text,
      })),
    });
  }
  console.log(`🍽️   ${MENUS.length} menus created`);

  console.log('\n🎉  Seed สำเร็จ!\n');
  console.log('  👨‍💼 Admin : admin@dorm.com  / admin123');
  console.log('  👩  User  : min@dorm.com    / pass123');
  console.log('  🧑  User  : pim@dorm.com    / pass123');
  console.log('  👧  User  : fern@dorm.com   / pass123');
  console.log('  🧑‍💻 User  : big@dorm.com    / pass123\n');
  process.exit(0);
}

seed().catch(err => { console.error('❌', err); process.exit(1); });
