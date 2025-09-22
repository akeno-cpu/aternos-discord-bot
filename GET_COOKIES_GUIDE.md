# 🍪 How to Get Fresh Aternos Cookies

The 403 errors you're experiencing are likely due to expired or invalid Aternos cookies. Here's how to get fresh ones:

## 📋 Step-by-Step Guide

### 1. Open Your Aternos Server Page
- Go to [https://aternos.org/server/](https://aternos.org/server/)
- Make sure you're **logged in** to your Aternos account
- Navigate to your specific server page

### 2. Open Browser Developer Tools
- Press **F12** on your keyboard (or right-click → "Inspect")
- This will open the Developer Tools panel

### 3. Navigate to Cookies
- Click on the **"Application"** tab (Chrome) or **"Storage"** tab (Firefox)
- In the left sidebar, expand **"Cookies"**
- Click on **"https://aternos.org"**

### 4. Find the Required Cookies
Look for these two cookies and copy their **values**:

#### ATERNOS_SESSION
- This is a long string of characters
- Usually starts with letters/numbers
- Example format: `CjJ0jeB9fYj4Clm4yP5uvz63HCK26R7eqygum0NsU3RrPPKGVmhAR7WV07m9qGdFhlOy5g5AsSJQBu3GGnxHqVNjUulRqEJps3ye`

#### ATERNOS_SERVER
- This is usually shorter
- Example format: `7PVbRU1lOQoeDrrv`

### 5. Update Your .env File
- Open your `.env` file
- Replace the old cookie values with the new ones:

```env
ATERNOS_SESSION=YOUR_NEW_SESSION_COOKIE_HERE
ATERNOS_SERVER=YOUR_NEW_SERVER_COOKIE_HERE
```

### 6. Test the Bot
- Restart your bot: `npm start`
- Try using `/configure` command with the new cookies
- Test with `/status` command

## 🔍 Troubleshooting

### If Cookies Keep Expiring
- Aternos cookies can expire after some time
- You may need to refresh them periodically
- Make sure you're copying the **complete** cookie values

### If You Still Get 403 Errors
1. **Clear browser cache** and try again
2. **Log out and log back in** to Aternos
3. **Try a different browser** to get fresh cookies
4. **Check if your Aternos account** is in good standing

### Cookie Format Issues
- Make sure there are **no spaces** in the cookie values
- Don't include quotes around the values
- Copy the **exact** values from the browser

## 📱 Alternative Method (Mobile/Tablet)

If you're having trouble on desktop:

1. Use your phone/tablet browser
2. Go to aternos.org and log in
3. Use browser developer tools (if available)
4. Or use a browser extension that shows cookies

## ⚠️ Important Notes

- **Never share your cookies** with anyone
- **Keep them secure** - they give access to your server
- **Update them regularly** if they expire
- **Don't commit cookies** to version control

## 🆘 Still Having Issues?

If you continue to get 403 errors:

1. Check if your Aternos account is working normally in the browser
2. Try creating a new Aternos server to test
3. Contact Aternos support if your account has issues
4. Consider that Aternos may have changed their API (which would require bot updates)

---

**Remember**: The cookies are like passwords - they authenticate you with Aternos. Keep them safe and update them when they expire!
