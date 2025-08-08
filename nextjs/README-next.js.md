# 📸 Cloudinary Upload Template — Next.js + TypeScript

This is a starter setup for uploading images to Cloudinary using **Next.js App Router**. It is made for developers who want to help clients upload photos without giving them access to Cloudinary.

---

## 🗂️ What This Includes

You will copy 3 files into your own Next.js project:

| File                   | Where It Goes                  | What It Does                     |
| ---------------------- | ------------------------------ | -------------------------------- |
| `cloudinary.config.ts` | in a `lib/` or `utils/` folder | Stores your Cloudinary settings  |
| `route.ts`             | in `app/api/upload/`           | Handles the upload to Cloudinary |
| `UploadWidget.tsx`     | in `components/`               | A basic image upload form        |

---

## ✅ Step-by-Step Setup

### 1. Copy the Files

From this template:

```
nextjs/components/UploadWidget.tsx
nextjs/app/api/upload/route.ts
common/cloudinary.config.ts
```

Paste them into your own Next.js project:

```
your-project/
├── app/
│   └── api/
│       └── upload/
│           └── route.ts
├── components/
│   └── UploadWidget.tsx
├── lib/
│   └── cloudinary.config.ts
```

> You can use `utils/` instead of `lib/` if that's what your project uses.

---

### 2. Add Environment Variables

In your `.env.local` file (in the root of your project), add:

```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_UPLOAD_PRESET=your-upload-preset
CLOUDINARY_FOLDER=name-of-folder
```

Where to find these in Cloudinary:

- Go to your Cloudinary dashboard
- Click **Settings** > **Upload**
- Scroll to **Upload Presets**
  - Create a **new unsigned preset**
  - Give it a folder name like `maybe-she-can-bake/products`
- Use the preset name and folder name in your `.env.local`

---

### 3. Use the UploadWidget

In any page or component:

```tsx
import UploadWidget from "@/components/UploadWidget";

export default function Page() {
  return (
    <div>
      <h1>Upload an Image</h1>
      <UploadWidget />
    </div>
  );
}
```

What it does:

- Lets a user select an image
- Sends it to Cloudinary
- Shows the image after upload
- You can copy the URL or save it to your database

---

## 🔁 What You Need to Change Per Client

| What           | File               | Example                                 |
| -------------- | ------------------ | --------------------------------------- |
| Folder name    | `.env.local`       | `maybe-she-can-bake/products`           |
| Upload preset  | `.env.local`       | The unsigned preset you created         |
| Styling        | `UploadWidget.tsx` | Update classes or layout                |
| Image handling | Your form logic    | Save the image URL in your DB if needed |

---

## 🔧 Optional Improvements (Not Required)

These are things you might add later if you want:

- Show a loading spinner or progress bar
- Let users upload multiple images
- Crop or resize using Cloudinary URL settings
- Save the image to a
  database or CMS
- Add drag-and-drop or preview before uploading

You don’t need to do any of that right now. This setup works as-is.

---

## 🧼 If You Ever Need to Move the Client to Their Own Cloudinary Account

You can switch out the `.env.local` values anytime.

```env
CLOUDINARY_CLOUD_NAME=new-cloud-name
CLOUDINARY_UPLOAD_PRESET=new-upload-preset
CLOUDINARY_FOLDER=new-folder-name
```

All the code will still work. You don’t need to change anything else.

---

## 🧪 Test to Make Sure It Works

1. Run your Next.js app with `npm run dev`
2. Go to the page where you used `<UploadWidget />`
3. Select an image file
4. Click the upload button
5. You should see the image appear on the screen
6. If something doesn’t work, open the browser console and look for errors

---

## 📌 Summary of What You Need

- A free [Cloudinary account](https://cloudinary.com/users/register/free)
- An **unsigned upload preset** in Cloudinary
- A **folder name** to keep uploads organized
- Your Cloudinary **cloud name** (found in the dashboard)
- A Next.js app using the App Router

You only need to change the **.env file** and **styling** for each new client.

---

## ✅ You're Done!

If you followed all the steps and the image uploads successfully, you are ready to use this in real projects.

If you want to see the version for a Vite + Node.js project, go to the `vite-node` folder.
