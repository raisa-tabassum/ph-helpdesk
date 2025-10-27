import "./App.css";
import Navbar from "./components/Navbar";
import IssuesManagement from "./IssueManagement";
import Footer from "./components/Footer";
import Loading from "./Loading";
import { Suspense } from "react";

const fetchIssues = async()=>{
  const result = await fetch("/data.json")
  return result.json()
}

function App() {
  const fetchPromise = fetchIssues()
    return (
    <div>
      <Navbar/>

      <Suspense fallback={<Loading/>}>
        <IssuesManagement fetchPromise={fetchPromise}></IssuesManagement>
      </Suspense>

      <Footer/>

    </div>
    )
}

export default App;