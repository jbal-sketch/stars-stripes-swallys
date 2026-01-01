# Verify Database Setup in Supabase

## Quick Check: Did the SQL Script Run Successfully?

1. **Go to your Supabase Dashboard**
2. **Click "Table Editor"** in the left sidebar
3. **You should see these 4 tables:**
   - ✅ `profiles`
   - ✅ `pubs` (should have 20 rows - 10 Boston, 10 Miami)
   - ✅ `convoy_posts`
   - ✅ `safety_acknowledgments`

If you see all 4 tables, your database setup is complete! ✅

---

## If Tables Are Missing: Run the SQL Script

1. **Go to SQL Editor** in Supabase (left sidebar)
2. **Click "New query"**
3. **Open the file:** `lib/supabase-setup.sql` from this project
4. **Copy ALL the contents** (Cmd+A, then Cmd+C)
5. **Paste into the SQL Editor**
6. **Click "Run"** (or press Cmd+Enter)
7. **You should see:** "Success. No rows returned" or similar

---

## Verify Pubs Were Inserted

1. In **Table Editor**, click on the `pubs` table
2. You should see 20 pubs listed
3. Check that you have pubs in both Boston and Miami

If you see the pubs, everything is set up correctly! 🎉

