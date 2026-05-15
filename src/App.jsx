
import { SpacecraftProvider } from "./Context/SpacecraftContext";
import SpacecraftBuilder from "./Components/SpacecraftBuilder";
import "./App.css";

function App() {
  return (
    <SpacecraftProvider>
      <SpacecraftBuilder />
    </SpacecraftProvider>
  );
}

export default App;