import React, { useState } from "react";
import { featuresList } from "./features";

const App: React.FC = () => {
  const [selectedFeatureIndex, setSelectedFeatureIndex] = useState(0);

  const {
    component: FeatureComponent,
    description,
    docsUrl,
  } = featuresList[selectedFeatureIndex];

  return (
    <>
      <header>React Features Playground</header>
      <main>
        <nav>
          {featuresList.map((f, i) => (
            <button
              key={f.name}
              onClick={() => setSelectedFeatureIndex(i)}
              style={{
                backgroundColor: i === selectedFeatureIndex ? "#61dafb" : "",
                color: i === selectedFeatureIndex ? "#000" : "",
              }}
            >
              {f.name}
            </button>
          ))}
        </nav>
        <section>
          <FeatureComponent />
          <div
            style={{
              marginTop: "1.5rem",
              padding: "1rem",
              background: "var(--card-bg)",
              borderRadius: "8px",
              border: "1px solid #333",
            }}
          >
            <h3>About this feature</h3>
            <p style={{ lineHeight: "1.5" }}>{description}</p>
            {docsUrl && (
              <a
                href={docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--primary-color)" }}
              >
                📄 Read more in the docs
              </a>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default App;
