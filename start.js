import 'dotenv/config';
import { generateBounty } from './web-app/lib/generateBounty.js';

console.log("🤠 Зв'язуюсь з офісом шерифа...");

try {
    const outlaw = await generateBounty();
    console.log("✅ Бандит згенерований успішно:");
    console.log(outlaw);
} catch (error) {
    console.error("❌ Щось пішло не так:", error.message);
}