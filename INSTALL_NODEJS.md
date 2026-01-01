# Installing Node.js on macOS

You need Node.js to run this project. Here's the easiest way to install it:

## Method 1: Direct Download (Easiest - Recommended)

1. **Go to the Node.js website:**
   - Open your browser and go to: https://nodejs.org/
   - You'll see two download buttons

2. **Download the LTS version:**
   - Click the green "LTS" button (Long Term Support)
   - This will download a `.pkg` file (e.g., `node-v20.x.x.pkg`)

3. **Install Node.js:**
   - Open the downloaded `.pkg` file
   - Follow the installation wizard (click "Continue" through all steps)
   - You may need to enter your Mac password
   - Click "Install" to finish

4. **Verify installation:**
   - Close and reopen your terminal (or open a new terminal window)
   - Run these commands to verify:
     ```bash
     node --version
     npm --version
     ```
   - You should see version numbers (e.g., `v20.11.0` and `10.2.4`)

5. **Now install project dependencies:**
   ```bash
   cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"
   npm install
   ```

---

## Method 2: Using Homebrew (If you want to install Homebrew first)

If you prefer using Homebrew:

1. **Install Homebrew:**
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
   Follow the prompts and enter your password when asked.

2. **Install Node.js:**
   ```bash
   brew install node
   ```

3. **Verify installation:**
   ```bash
   node --version
   npm --version
   ```

4. **Install project dependencies:**
   ```bash
   cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"
   npm install
   ```

---

## Troubleshooting

### "Command not found" after installation
- **Close and reopen your terminal** - this refreshes your PATH
- Or run: `source ~/.zshrc` (if using zsh)

### Still not working?
- Make sure you downloaded the macOS installer (not Linux or Windows)
- Try restarting your computer
- Check that the installation completed successfully

### Check if Node.js is installed but not in PATH
```bash
ls /usr/local/bin/node
ls /opt/homebrew/bin/node
```

If you see node in one of these locations, you may need to add it to your PATH.

---

## What You're Installing

- **Node.js**: The JavaScript runtime (lets you run JavaScript outside the browser)
- **npm**: Node Package Manager (comes with Node.js, lets you install packages)

Both are needed to run this Next.js project.

---

**After installing Node.js, come back and we'll continue with Step 1 (npm install)!**

