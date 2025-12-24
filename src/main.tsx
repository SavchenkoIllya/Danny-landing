import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider, createSystem, defaultConfig } from "@chakra-ui/react";
import App from "./App.tsx";
import "@fontsource-variable/source-sans-3/index.css";

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      fonts: {
        DEFAULT: { value: "Source Sans 3 sans-serif" },
      },
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChakraProvider value={system}>
      <App />
    </ChakraProvider>
  </StrictMode>,
);
