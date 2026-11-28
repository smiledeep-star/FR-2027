# Collecting registrations in Google Sheets (no OTP)

The website posts every registration to a small Google Apps Script. The script writes a new row into **your** Google Sheet.
Because the sheet lives in your Drive, you own it and can open it any time, including while entries are coming in
(Google Sheets updates live: new rows just appear).

## One-time setup (about 5 minutes)

1. **Create the sheet** with the Google account that should own the data (use the shared E-Cell account, not a personal one that might be lost).
   Name it e.g. `FR 2027 Registrations`.
2. In the sheet: **Extensions > Apps Script**. Delete the sample code and paste the contents of `google-apps-script/Code.gs`. Save.
3. In the editor, choose the function **`setup`** and click **Run**. Google asks for permission once: approve it.
   This creates the `Registrations` tab with its header row.
4. **Deploy > New deployment > type: Web app**
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
   - Click **Deploy** and copy the **Web app URL** (ends in `/exec`).
5. Put that URL in the website:
   - locally: copy `.env.example` to `.env.local` and set `VITE_GOOGLE_SCRIPT_URL=<the /exec URL>`
   - on Vercel/Netlify: add the same variable under *Environment Variables*, then redeploy.
6. **Test it**
   - Open the `/exec` URL in a browser: you should see `{"status":"ok", ...}`.
   - Submit one test registration on the site: a row appears in the sheet within a few seconds.
   - Delete the test row afterwards.

## Giving your team access
Use the normal **Share** button on the sheet (Viewer for people who only read, Editor for people who manage entries).
The web-app URL does **not** give anyone access to the data: it can only add new rows, and opening it shows nothing but `status: ok`.

## Good to know
- **Changed the script later?** Deploy > Manage deployments > Edit (pencil) > Version: *New version* > Deploy. The URL stays the same.
- **Duplicates:** the script rejects a second registration with the same email or scholar number.
- **Bots:** the form has a hidden trap field; anything that fills it is silently ignored.
- **Get an email for each registration:** set `NOTIFY_EMAIL` at the top of `Code.gs`.
- **Don't rename** the `Registrations` tab or move the header columns, or the script will create a fresh tab.
- **Privacy:** the sheet contains phone numbers and emails of students. Share it only with people who need it.
