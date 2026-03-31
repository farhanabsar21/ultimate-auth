import { useEffect, useState } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { useAuthStore } from "./auth/auth.store";

function App() {
  const bootstrapAuth = useAuthStore((state) => state.bootstrapAuth);
  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        await bootstrapAuth();
      } finally {
        setBootstrapped(true);
      }
    }

    void init();
  }, [bootstrapAuth]);

  if (!bootstrapped) {
    return <p style={{ padding: 24 }}>Loading application...</p>;
  }

  return <RouterProvider router={router} />;
}

export default App;
