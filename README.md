# WeatherHub – Modern Weather Web Application

WeatherHub is a sleek, responsive, and real-time weather web application built using Next.js, React, TypeScript, TailwindCSS, and shadcn/ui. It provides beautiful visual representations of current weather conditions, a 7-day forecast, hourly predictions, air quality indices, UV indices, and celestial events (sunrise/sunset).

## 🚀 Tech Stack
- **Framework**: Next.js 15 (App Router)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query) + Axios
- **Styling**: TailwindCSS (v4) with Custom Glassmorphism
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **API Source**: WeatherAPI.com

## ⚙️ Getting Started

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory and add your WeatherAPI key:
```env
NEXT_PUBLIC_WEATHER_API_KEY=your_weatherapi_key_here
```
> Get a free API key at [WeatherAPI.com](https://www.weatherapi.com/signup.aspx).

### 3. Run Development Server
```bash
npm run dev:turbo
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ☁️ Deploying to Vercel

Since this is a standard Next.js project, it is fully optimized for zero-config deployment on Vercel. Follow these simple steps:

### Step 1: Push Code to GitHub / GitLab / Bitbucket
Initialize git (if not already done) and push your code to a remote repository:
```bash
git init
git add .
git commit -m "feat: complete WeatherHub layout and features"
# Link to your repository and push
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **Add New** > **Project**.
3. Import your WeatherHub repository.
4. **Environment Variables**: Under the Environment Variables section, add:
   - **Key**: `NEXT_PUBLIC_WEATHER_API_KEY`
   - **Value**: `YOUR_ACTUAL_WEATHER_API_KEY` (e.g., `3dc23f69fdda43eda3182752261306`)
5. Click **Deploy**. Vercel will auto-detect Next.js, run `npm run build`, and deploy your app in less than a minute!
