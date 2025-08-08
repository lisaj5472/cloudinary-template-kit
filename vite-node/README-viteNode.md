# 📸 Cloudinary Upload Template — Vite + React + Node.js (Express)

This is a starter setup for uploading images to Cloudinary using a **React front end (with Vite)** and a **Node.js + Express backend**.

This is for developers helping non-technical clients upload images. You host the Cloudinary account and connect it through code.

---

## 🗂️ What This Includes

You will copy 3 files into your own project:

| File                   | Where It Goes                 | What It Does                         |
| ---------------------- | ----------------------------- | ------------------------------------ |
| `UploadWidget.tsx`     | In your React client          | A form to select and upload an image |
| `upload.ts`            | In your Node backend route    | Handles the upload to Cloudinary     |
| `cloudinary.config.ts` | In a shared or backend folder | Stores your Cloudinary settings      |

---

## ✅ Step-by-Step Setup

### 1. Copy the Files

From this template:

```
vite-node/client/src/components/UploadWidget.tsx
vite-node/server/src/routes/upload.ts
common/cloudinary.config.ts
```

Paste into your own project:

```
your-project/
├── client/
│   └── src/
│       └── components/
│           └── UploadWidget.tsx
├── server/
│   └── src/
│       └── routes/
│           └── upload.ts
├── server/
│   └── src/
│       └── cloudinary.config.ts   # or move this into a config folder
```

---

### 2. Add Environment Variables

In your **server** folder, create a file called `.env`:

```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_UPLOAD_PRESET=your-upload-preset
CLOUDINARY_FOLDER=name-of-folder
```

In `cloudinary.config.ts`, read those variables using:

```ts
const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
```

> Make sure you load the `.env` file in your backend using `dotenv.config()` at the top of your main `server.ts` or `index.ts`.

---

### 3. Set Up the Express Route

In your Express server, make sure you import and use the upload route:

```ts
import uploadRoute from "./routes/upload";
app.use("/api/upload", uploadRoute);
```

---

### 4. Use the Upload Widget

In your React app, use the component like this:

```tsx
import UploadWidget from "./components/UploadWidget";

function App() {
  return (
    <div>
      <h1>Upload an Image</h1>
      <UploadWidget />
    </div>
  );
}

export default App;
```

What it does:

- Lets a user select an image
- Sends it to your Express server
- Server sends it to Cloudinary
- Displays the uploaded image

---

## 🔁 What You Change Per Client

| What             | File               | Example                   |
| ---------------- | ------------------ | ------------------------- |
| Folder name      | `.env`             | `higher-being/gallery`    |
| Upload preset    | `.env`             | from Cloudinary dashboard |
| Styling          | `UploadWidget.tsx` | change layout and buttons |
| Where image goes | client-side logic  | save to DB or local state |

---

## ✅ How to Test

1. Run both the **client** and **server** (`npm run dev` in each)
2. Go to the page with the upload form
3. Select an image
4. Click the button
5. You should see your image appear

If something doesn’t work:

- Check the browser console
- Check the terminal logs for the backend

---

## 🧼 If You Want to Switch the Cloudinary Account

Just change the `.env` file in the backend. You don’t need to change any code.

---

## 📌 What You Need

- A working React + Vite frontend
- A working Node.js + Express backend
- A free Cloudinary account
- An **unsigned upload preset**
- A folder name for image organization

---

You’re ready to go!
