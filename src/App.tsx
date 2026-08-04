import { useEffect, useState } from "react";
import { Editor } from "@horasan/webmodules";
import { createPlaygroundProject } from "./playground-project";

function InitErrorBanner({ message }: { message: string }) {
  return (
    <div
      style={{
        padding: "1rem",
        margin: "1rem",
        borderRadius: "8px",
        border: "1px solid #fca5a5",
        background: "#fef2f2",
        color: "#991b1b",
      }}
    >
      Editör başlatılamadı: {message}
    </div>
  );
}

/**
 * Playground host — seed proje + FakeStore showcase.
 * Onboarding / StrictMode koruması Editor içinde kalır.
 */
function App() {
  const [initError, setInitError] = useState<string | null>(null);

  useEffect(() => {
    let editor: Editor | undefined;

    try {
      editor = new Editor({
        container: "#wm",
        project: createPlaygroundProject(),
        features: {
          onboarding: false,
          autoSave: true,
        },
        registryUrl: "http://localhost:3920",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("Editor başlatılamadı:", error);
      setInitError(message);
      return;
    }

    return () => {
      editor?.destroy();
    };
  }, []);

  if (initError) {
    return <InitErrorBanner message={initError} />;
  }

  return <div id="wm" style={{ height: "100vh", width: "100%" }} />;
}

export default App;
