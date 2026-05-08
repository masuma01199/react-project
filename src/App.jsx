import "./App.css";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import { Suspense } from "react";
import IssuesManagement from "./Components/IssuesManagement";
const fetchIssues = async () => {
  const result = await fetch("/data.json");
  return result.json();
};
function App() {
  const fetchPromise = fetchIssues();
  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback={"Loading..."}>
        <IssuesManagement fetchPromise={fetchPromise}></IssuesManagement>
      </Suspense>

      <Footer></Footer>
    </>
  );
}

export default App;
