import { useEffect, useState } from "react";
import "./App.css";
import { ThemeProvider } from "./contexts/theme";
import ThemeBtn from "./components/ThemeBtn";
import Card from "./components/Card";
import Card2 from "./components/Card2";
import Card3 from "./components/Card3";

function App() {
  const [themeMode, setThemeMode] = useState("light");

  const lightTheme = () => {
    setThemeMode("light");
  };

  const darkTheme = () => {
    setThemeMode("dark");
  };

  useEffect(() => {
    document.querySelector("html").classList.remove("light", "dark");
    document.querySelector("html").classList.add(themeMode);
  }, [themeMode]);

  return (
    <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
      <div className="transition-colors min-h-screen items-center bg-slate-100 dark:bg-slate-950">
        <header className="flex justify-between  w-full mx-auto px-6 md:px-12 py-6">
          <h1 className="text-3xl p-3 font-extrabold text-slate-900 dark:text-white">
            Shop<span className="text-blue-500">X.</span>
          </h1>
          <ThemeBtn />
        </header>
        <section className="text-center px-5 py-12">
          <p className="text-2xl font-semibold text-blue-500 uppercase  mb-3">
            Premium Collection
          </p>
          <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-5  ">
            Discover Your <span className="text-blue-500">Style.</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-lg">
            Explore premium gadgets and accessories designed to make your
            everyday life better.
          </p>
        </section>
        <main className="max-w-7xl mx-auto pb-20">
          <div className="flex justify-between items-center m-6 mb-3">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Featured Products
            </h3>

            <span className="text-sm text-slate-900 dark:text-slate-400">
              3 Products
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center p-4 gap-8 w-full max-w-7xl mx-auto">
            <Card />
            <Card2 />
            <Card3 />
          </div>
        </main>
        <footer className="text-center flex justify-between border-t px-15 py-6 gap-3 border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            &copy; 2026 ShopX. All rights reserved
          </p>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Designed & Developed by{" "}
            <span className="text-blue-600 hover:text-blue-400 dark:text-blue-400 font-bold dark:hover:text-blue-300 cursor-pointer">
              Rehan.
            </span>
          </p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
