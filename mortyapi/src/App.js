import "./App.css";
import Typography from "@mui/material/Typography";
import Webheader from "./Webheader";
import Mappage from "./Mappage";
import Footer from "./Footer";
// import ReduxUi from './ReduxUi';
// import CrudUi from './CrudUi';
import ReduxCUi from "./ReduxCUi";

function App() {
  return (
    <div>
      <Webheader></Webheader>
      <Mappage></Mappage>
      <Footer></Footer>
      {/* <ReduxUi></ReduxUi> */}
      {/* <CrudUi></CrudUi> */}
      {/* <ReduxCUi></ReduxCUi> */}
    </div>
  );
}

export default App;
