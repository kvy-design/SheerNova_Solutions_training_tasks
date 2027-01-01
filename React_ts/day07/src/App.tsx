import ThemeContext from "./tasks/task-1/Context/ThemeContext";
import UseContext from "./tasks/task-1/UseContext/UseContext";
import TestMedia from "./tasks/task-10/TestMedia";
import Dropdown from "./tasks/task-11/Dropdown";
import TestPagination from "./tasks/task-12/TestPagination";
import { SettingsProvider } from "./tasks/task-13/SettingContext";
import SettingsPanel from "./tasks/task-13/SettingPanel";
import OnlineStatus from "./tasks/task-14/OnlineStatus";
import UseOnlineStatus from "./tasks/task-14/UseOnlineStatus";
import AuthContext from "./tasks/task-2/context/AuthContext";
import UseAuthCont from "./tasks/task-2/useContext/UseAuthCont";
import NotificationContext from "./tasks/task-3/context/NotificationContext";
import UseNotificationContext from "./tasks/task-3/useContext/UseNotificationContext";
import LanguageContext from "./tasks/task-4/context/LanguageContext";
import UseLang from "./tasks/task-4/useContex/UseLang";
import AppRoutes from "./tasks/task-5/routes/AppRoutes";
import ComponentA from "./tasks/task-6/components/ComponentA";
import ComponentB from "./tasks/task-6/components/ComponentB";
import TestHook from "./tasks/task-7/Components/TestHook";
import Products from "./tasks/task-8/Products";
import TestToggle from "./tasks/task-9/TestToggle";

function App() {
  return (
    <>
      <div className="">
        {/* <TestingIcon/> */}
        <ThemeContext>
          <UseContext />
        </ThemeContext>
        <AuthContext>
          <UseAuthCont />
        </AuthContext>
        <NotificationContext>
          <UseNotificationContext />
        </NotificationContext>
        <LanguageContext>
          <UseLang />
        </LanguageContext>
        <div className="border-2 p-4 m-3">
          <span className="m-3">task-5</span>
          <AppRoutes />
        </div>
        task-6
        <div className="flex gap-6">
          <ComponentA />
          <ComponentB />
        </div>
        <div className="m-5">task-7</div>
        <TestHook />
        <div className="m-5">task-8</div>
        <Products />
        <div className="m-5">task-9</div>
        <TestToggle />
        <div className="m-5 p-6 border-b border-t">
          task-10
          <TestMedia />
          <div className="m-5 p-6 border-b border-t">
            task-11
            <Dropdown />
          </div>
        </div>
        <div className="m-5 p-6 border-b border-t">
          task-12
          <TestPagination />
        </div>
        <div className="m-5 p-6 border-b border-t">
          task-13
          <SettingsProvider>
            <SettingsPanel />
          </SettingsProvider>
        </div>
        <div className="m-5 p-6 border-b border-t">
          task-14
            <OnlineStatus/>
        </div>
      </div>
    </>
  );
}

export default App;
