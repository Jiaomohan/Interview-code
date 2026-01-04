import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import routes from "~react-pages";
import MainLayout from "./layouts/MainLayout";
import { ContactProvider } from './context/ContactContext'

function App() {
  const element = useRoutes(routes);

  return (
    <Suspense
      fallback={
        <div
          style={{
            width: "100%",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#2e2e2e",
          }}
        >
          <div style={{color:'#fff'}}>加载中.....</div>
        </div>
      }
    >
      <ContactProvider>
        <MainLayout>
          {element}
        </MainLayout>
      </ContactProvider>
    </Suspense>
  );
}

export default App;
