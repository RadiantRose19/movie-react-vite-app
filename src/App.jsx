import "./App.css";
import  AppProvider  from "./context/authcontext";   // ← Change this if your context file name is different
import AppRouter from "./router/approuter";           // ← Your router file

function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}

export default AppProvider;