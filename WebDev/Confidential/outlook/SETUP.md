# Cache Digitech Live Mail Viewer - Setup Instructions

## Prerequisites

- Node.js 18+
- Microsoft 365 tenant with admin access
- Azure Portal access

## Step 1: Azure AD App Registration (Outlook Resume Fetcher)

Use the existing **Outlook Resume Fetcher** app. If creating new:
1. Go to [Azure Portal](https://portal.azure.com) → **Microsoft Entra ID** → **App registrations** → **New registration**
2. Name: `Outlook Resume Fetcher`
3. Supported account types: **Accounts in this organizational directory only**
4. Redirect URI: **Single-page application (SPA)** → `http://localhost:3000` (add production URL later)
5. Register

## Step 2: Configure API Permissions

1. Open your app → **API permissions** → **Add a permission**
2. **Microsoft Graph** → **Application permissions**
3. Add:
   - `User.Read.All` – Read all users' full profiles
   - `Mail.Read` – Read mail in all mailboxes
4. Click **Grant admin consent**

## Step 3: Create Client Secret

1. **Certificates & secrets** → **New client secret**
2. Add description, choose expiry
3. **Copy the Value** immediately (you cannot view it again)

## Step 4: Get Application IDs from Outlook Resume Fetcher

In Azure, open the **Outlook Resume Fetcher** app registration. From **Overview**, copy:
- **Application (client) ID**
- **Directory (tenant) ID**

## Step 5: Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
AZURE_TENANT_ID=<your-tenant-id>
AZURE_CLIENT_ID=<your-client-id>
AZURE_CLIENT_SECRET=<your-client-secret>
PORT=3001
FRONTEND_URL=http://localhost:3000
```

Start the backend:

```bash
npm run start:dev
```

Backend runs at `http://localhost:3001`

## Step 6: Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_AZURE_CLIENT_ID=<your-client-id>
NEXT_PUBLIC_AZURE_TENANT_ID=<your-tenant-id>
NEXT_PUBLIC_REDIRECT_URI=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at `http://localhost:3000`

## Step 7: Sign In

1. Open `http://localhost:3000`
2. Click **Sign in with Microsoft**
3. Sign in with a Microsoft 365 account (admin recommended for full tenant access)
4. After sign-in, you can list users and view their inboxes

## Production Deployment

1. **HTTPS**: Use HTTPS for both frontend and backend
2. **Redirect URI**: Add your production URL to Azure app registration (e.g. `https://mailviewer.yourapp.com`)
3. **Environment**: Set production env vars (use `https://...` for FRONTEND_URL and NEXT_PUBLIC_*)
4. **CORS**: Update `FRONTEND_URL` in backend to your production frontend URL

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Invalid or expired token" | Ensure user signed in; token may have expired – sign out and sign in again |
| "Failed to load users" | Check Application permissions granted and admin consent |
| "Failed to load inbox" | Verify Mail.Read application permission |
| CORS errors | Ensure FRONTEND_URL in backend matches frontend origin |
