# 📸 Cloudinary Upload Template Kit

This is a plug-and-play template kit for integrating **Cloudinary image uploads** into web apps using either:

- **Next.js (App Router)**
- **React (Vite) + Node.js (Express)**

It’s designed to help developers manage Cloudinary uploads on behalf of clients who do not need to access Cloudinary directly. All uploads are handled using an **unsigned upload preset**, and configuration is managed via environment variables.

---

## 📁 Folder Structure

```txt
cloudinary-template-kit/
├── examples/                  # Client-specific examples or overrides
│   ├── higher-being/
│   └── maybe-she-can-bake/
├── nextjs/                    # For Next.js projects using App Router
│   ├── app/api/upload/        # API route for uploads
│   ├── components/            # Upload widget component
│   ├── lib/                   # Cloudinary config
│   └── README-next.js.md      # Next.js setup instructions
├── vite-node/                 # For Vite + Express stack
│   ├── client/                # React upload widget
│   ├── server/                # Express route and config
│   └── README-viteNode.md     # Vite + Node setup instructions
├── .env                       # Optional sample or test file
├── tsconfig.json              # Optional: disables type errors in this repo
└── README.md                  # This file
```
