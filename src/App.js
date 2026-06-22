import "./App.css";
import Layout from "./components/Layout/Layout";
import { Outlet } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

export default App;