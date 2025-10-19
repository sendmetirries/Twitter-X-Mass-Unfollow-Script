# 🧹 Twitter/X Mass Unfollow Script

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Status](https://img.shields.io/badge/status-active-brightgreen)
![Twitter Automation](https://img.shields.io/badge/Twitter-Automation-blue)

> ⚠️ **Use responsibly.** This script is for personal use only. Abuse may result in rate limiting or account restrictions on Twitter/X.

---

## ✨ Features

- ✅ **Mass unfollow** up to **200 accounts** in one run (configurable)  
- 🧠 **Skips mutual followers** (people who follow you back)  
- 🛑 **Skips verified / organization accounts** (blue check accounts)  
- ⏳ **Randomized delays** between actions to mimic human behavior  
- 🔄 **Auto-scrolls** the following list to process more users automatically  
- 🧰 100% browser-based — **no extensions or logins required**

---

## ⚠️ Disclaimer

> This script is **not affiliated with Twitter/X**.  
> It interacts with the DOM in your browser like a human would, but **any automated behavior can still trigger Twitter’s anti-spam/rate limit systems**.

- 📝 **Use small batches** (e.g., 50–100 unfollows at a time)  
- 💤 If you get rate limited, **stop and try again later**  
- ❌ Don’t use this with multiple automation tools simultaneously

---

## 🛠 Configuration

At the top of the script, you can adjust a few key settings:

```js
const followsYouText = "Follows you";  // Change if your X language isn't English
const maxUnfollows = 200;             // Maximum accounts to unfollow in one run
const minDelay = 500;                 // Minimum delay (ms) between actions
const maxDelay = 2000;                // Maximum delay (ms) between actions
```

- 🌐 If your interface is not in English, change `followsYouText` (e.g. `"Te sigue"` for Spanish).  
- 🧮 Lower `maxUnfollows` if you want to be more cautious with limits.  
- 🐢 Increase delays if you want to mimic slower human actions.

---

## 🚀 How to Use

1. Open [Twitter/X](https://twitter.com) in a **desktop browser**.  
2. Navigate to your **Following** page:  
   ```
   https://twitter.com/YOUR_USERNAME/following
   ```
3. Press **F12** or **Right-click → Inspect** to open **Developer Tools**.  
4. Switch to the **Console** tab.  
5. **Paste** the entire script into the console.  
6. Hit **Enter** to run it.

You’ll see real-time logs like:

```
Starting unfollow to 200...
Skipping: Follows you.
Skipping: Verified (Verified account).
Unfollowed: 1.
Unfollowed: 2.
Reached max (200). Stopping.
```

---

## 🧠 How It Works

1. Finds all user cells on the following page.  
2. For each user:
   - Skips if they follow you back.
   - Skips if verified.
   - Otherwise, unfollows by clicking the unfollow and confirm buttons.
3. Waits a random amount of time between each unfollow (0.5–2s by default).  
4. Scrolls down to load more users and continues until the `maxUnfollows` limit is reached.

---

## ⚡ Pro Tips

- Run in **batches** of 50–100 for maximum safety.  
- Avoid using **third-party unfollow extensions** at the same time.  
- If your language is not English, update the **followsYouText** variable.  
- Consider **increasing delays** if your account is older or has high activity to avoid triggering spam detection.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

```
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction...
```

---

## ⭐ Example Use Case

> “I follow thousands of accounts, but many don’t follow me back anymore. I want to clean up my following list and keep mutuals and verified accounts.”

✅ This script automates exactly that — directly from your browser console.

---

## 📝 Author

**Twitter/X Mass Unfollow Script**  
Maintained by the community 🧠  
Pull requests and improvements welcome!

---

### 💡 Pro Tip

If you want to keep a backup list of people you unfollow, consider combining this with a simple DOM scraper to log usernames before unfollowing.
