This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started
First:
```
yarn install
```
First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

src/
├── pages/
│ ├── api/
│ │ └── save.ts # Mock API endpoint to simulate saving segment data
│ ├── components/
│ │ ├── icons/
│ │ │ └── minus.tsx # Custom minus icon component for schema removal
│ │ ├── index.module.scss # Styling for Save Segment drawer (SCSS modules)
│ │ └── save-segment.tsx # Drawer component for adding and saving segment schemas
│ ├── constants/
│ │ └── save-segment.ts # Contains dummy schema data and validation constants
│ ├── utils/ # (Empty/optional) for helper functions
│ ├── \_app.tsx # Next.js app wrapper
│ ├── \_document.tsx # Next.js document wrapper
│ └── index.tsx # Main page showing schemas table and Save Segment drawer
├── styles/ # Global styles if any
└── public/ # Public assets (images, icons, etc.)

---

### **README.txt**

This project is built using Next.js with TypeScript and Ant Design for the UI. It uses SCSS modules for styling and Axios for API calls. The main page (`index.tsx`) shows a table with dummy schema data and a “Save Segment” button that opens a drawer. The drawer (`save-segment.tsx`) lets you add or remove schemas, choose from preset options, and submit the data to a mock API (`/api/save`). The schema options, dummy data, and messages are stored in `constants/save-segment.ts`. A custom minus icon is used for removing schema rows. The project includes folders for `api`, `components`, `constants`, and `utils`, following a clean structure.
