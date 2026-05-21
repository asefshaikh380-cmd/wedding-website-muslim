const fs = require("fs");
const path = require("path");
const readline = require("readline");

const CONFIG_PATH = path.join(__dirname, "src", "config", "wedding.ts");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) => {
  return new Promise((resolve) => rl.question(query, resolve));
};

async function main() {
  console.log("\n==============================================");
  console.log("💍 LUXURY WEDDING CONFIGURATION WIZARD 💍");
  console.log("==============================================\n");
  console.log("This wizard will help you easily update key details on the wedding website.");
  console.log("Leave any field blank to keep its current value.\n");

  try {
    // Read the current config file
    let configContent = fs.readFileSync(CONFIG_PATH, "utf8");

    // Extract current values using regex (safe placeholders)
    const groomNameMatch = configContent.match(/groom:\s*{\s*name:\s*"([^"]+)"/);
    const brideNameMatch = configContent.match(/bride:\s*{\s*name:\s*"([^"]+)"/);
    const dateMatch = configContent.match(/eventDate:\s*"([^"]+)"/);
    const dateDisplayMatch = configContent.match(/eventDateDisplay:\s*"([^"]+)"/);
    const rsvpWhatsAppMatch = configContent.match(/rsvpWhatsAppNumber:\s*"([^"]+)"/);
    const venueMatch = configContent.match(/venue:\s*"([^"]+)"/);

    const currentGroom = groomNameMatch ? groomNameMatch[1] : "Ahmad Suleiman";
    const currentBride = brideNameMatch ? brideNameMatch[1] : "Sarah Al-Rashid";
    const currentDate = dateMatch ? dateMatch[1] : "2026-08-15T16:00:00+05:30";
    const currentDateDisplay = dateDisplayMatch ? dateDisplayMatch[1] : "Saturday, 15th August 2026";
    const currentRSVP = rsvpWhatsAppMatch ? rsvpWhatsAppMatch[1] : "+1234567890";

    // 1. Groom's Name
    const groomInput = await question(`1. Groom's Name [Current: ${currentGroom}]: `);
    const groomName = groomInput.trim() || currentGroom;

    // 2. Bride's Name
    const brideInput = await question(`2. Bride's Name [Current: ${currentBride}]: `);
    const brideName = brideInput.trim() || currentBride;

    // 3. Wedding Date (Display format)
    const dateDisplayInput = await question(`3. Wedding Date Display (e.g., Saturday, 15th August 2026) [Current: ${currentDateDisplay}]: `);
    const dateDisplay = dateDisplayInput.trim() || currentDateDisplay;

    // 4. ISO Wedding Date (for Countdown)
    console.log("\n--- Countdown Timer Setup ---");
    console.log("Format: YYYY-MM-DDTHH:MM:SS+TimezoneOffset (Example: 2026-08-15T16:00:00+05:30)");
    const dateInput = await question(`4. Date & Time for Countdown [Current: ${currentDate}]: `);
    const eventDate = dateInput.trim() || currentDate;

    // 5. RSVP WhatsApp Number
    console.log("\n--- RSVP Configuration ---");
    console.log("Must include country code (e.g. +911234567890 or +1234567890)");
    const rsvpInput = await question(`5. WhatsApp RSVP Number [Current: ${currentRSVP}]: `);
    const rsvpWhatsAppNumber = rsvpInput.trim() || currentRSVP;

    // Execute updates using regex replaces
    let updatedContent = configContent;

    // Replace Groom Name
    updatedContent = updatedContent.replace(
      /(groom:\s*{\s*name:\s*")([^"]+)(")/,
      `$1${groomName}$3`
    );

    // Replace Bride Name
    updatedContent = updatedContent.replace(
      /(bride:\s*{\s*name:\s*")([^"]+)(")/,
      `$1${brideName}$3`
    );

    // Replace Event Date Display
    updatedContent = updatedContent.replace(
      /(eventDateDisplay:\s*")([^"]+)(")/,
      `$1${dateDisplay}$3`
    );

    // Replace ISO Event Date
    updatedContent = updatedContent.replace(
      /(eventDate:\s*")([^"]+)(")/,
      `$1${eventDate}$3`
    );

    // Replace RSVP WhatsApp
    updatedContent = updatedContent.replace(
      /(rsvpWhatsAppNumber:\s*")([^"]+)(")/,
      `$1${rsvpWhatsAppNumber}$3`
    );

    // Write back the changes
    fs.writeFileSync(CONFIG_PATH, updatedContent, "utf8");

    console.log("\n==============================================");
    console.log("🎉 CONFIGURATION SUCCESSFUL! 🎉");
    console.log("==============================================");
    console.log(`- Groom Name: ${groomName}`);
    console.log(`- Bride Name: ${brideName}`);
    console.log(`- Date Display: ${dateDisplay}`);
    console.log(`- Countdown Date: ${eventDate}`);
    console.log(`- RSVP WhatsApp: ${rsvpWhatsAppNumber}`);
    console.log("\nChanges are immediately live! Check your browser.");
    console.log("==============================================\n");

  } catch (error) {
    console.error("An error occurred while updating configuration:", error);
  } finally {
    rl.close();
  }
}

main();
