
import { RouterProvider } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18n from 'i18next';
import { router } from "./routes/router";
import { ThemeProvider } from "./components/Theme/ThemeContext";
import { DateProvider } from "./context/PrimaryDateContext";

const App = () => {


  return (
    <ThemeProvider>
      <DateProvider>
        <I18nextProvider i18n={i18n}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500 }}>
            <RouterProvider router={router} />
          </div>
        </I18nextProvider>
      </DateProvider>
    </ThemeProvider>
  );
};

export default App;