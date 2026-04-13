import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/context/ThemeContext";
import { Navbar } from "@/components/Navbar";

import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Counter from "@/pages/Counter";
import Stopwatch from "@/pages/Stopwatch";
import Palindrome from "@/pages/Palindrome";
import Armstrong from "@/pages/Armstrong";
import ThemeChanger from "@/pages/ThemeChanger";
import Games from "@/pages/Games";
import Students from "@/pages/Students";
import AlarmClock from "@/pages/AlarmClock";
import Weather from "@/pages/Weather";
import Chatbot from "@/pages/Chatbot";
import ImageGen from "@/pages/ImageGen";
import Portfolio from "@/pages/Portfolio";
import Projects from "@/pages/Projects";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/counter" component={Counter} />
        <Route path="/stopwatch" component={Stopwatch} />
        <Route path="/palindrome" component={Palindrome} />
        <Route path="/armstrong" component={Armstrong} />
        <Route path="/theme" component={ThemeChanger} />
        <Route path="/games" component={Games} />
        <Route path="/students" component={Students} />
        <Route path="/alarm" component={AlarmClock} />
        <Route path="/weather" component={Weather} />
        <Route path="/chatbot" component={Chatbot} />
        <Route path="/image-gen" component={ImageGen} />
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/projects" component={Projects} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
