import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./LayoutPage/Layout";

/* Public Pages */
import Login from "./Pages/LOGIN_PAGE/Login";
import Register from "./Pages/Register/Register";

/* Dashboard */
import Routepath from "./Pages/RoutingPage/Routepath";

/* Operations */
import OperationsPage from "./Components/Documentation/OperationsPage";
import Entrycnt from "./Components/Container_ENTRY/Entrycnt";
import GateInEntry from "./Components/EmptyGatein/EmptyGatein";
import ContainerSearch from "./Pages/ContainerSearch";

/* Master */
import MasterPage from "./Components/Master/MasterPage";
import CustomerMasterForm from "./Pages/MasterPage/Masterpage";
import PackageMaster from "./Pages/PackageMaster/PackageMaster";
import CommodityMaster from "./Pages/CommodityMasterPage/CommodityMaster";
import BankMaster from "./Pages/BankMasterpage/BankMaster";
import EnblockUpload from "./Components/Enblock_FileCompo/EnblockUpload";






function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Layout Wrapper */}
        <Route element={<Layout />}>

          <Route path="/option" element={<Routepath />} />

          {/* Operations */}
          <Route path="/operations" element={<OperationsPage />} />
          <Route path="/cont_entry" element={<Entrycnt />} />
          <Route path="/gate-in" element={<GateInEntry />} />
          <Route path="/container-search" element={<ContainerSearch />} />

          {/* Master */}
          <Route path="/master" element={<MasterPage />} />
          <Route path="/customermaster" element={<CustomerMasterForm />} />
          <Route path="/packagemaster" element={<PackageMaster />} />
          <Route path="/commoditymaster" element={<CommodityMaster />} />
          <Route path="/bankmaster" element={<BankMaster />} />

{/* enblock */}
<Route path="/operations/enblock-upload" element={<EnblockUpload />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
