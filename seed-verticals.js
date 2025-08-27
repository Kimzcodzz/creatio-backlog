
import clientPromise from "../../lib/db";
import { sendSlackNotification } from "../../lib/notifications";

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || "creatio");
    const collection = db.collection("verticals");

    const verticals = [
      "insurance", "tax", "data_furnishing", "credit",
      "trading", "sports_betting", "dropshipping", "funding",
      "auto_brokerage", "series65", "lms_coaching",
      "lead_magnet", "health", "funnel_generator"
    ];

    let inserted = 0, skipped = 0;
    for (const name of verticals) {
      const exists = await collection.findOne({ name });
      if (exists) {
        skipped++;
      } else {
        await collection.insertOne({ name, createdAt: new Date() });
        inserted++;
      }
    }

    const message = `✅ Seed completed: Inserted ${inserted}, Skipped ${skipped}`;
    await sendSlackNotification(message);

    res.status(200).json({ inserted, skipped });
  } catch (e) {
    console.error(e);
    await sendSlackNotification(`❌ Seed failed: ${e.message}`);
    res.status(500).json({ error: e.message });
  }
}
