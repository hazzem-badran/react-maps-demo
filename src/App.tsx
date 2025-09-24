import { useState } from "react";
import "./App.css";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from "@vis.gl/react-google-maps";

function App() {
  const position = { lat: 37.7749, lng: -122.4194 }; // San Francisco coordinates

  const [open, setOpen] = useState(false);

  return (
    <APIProvider apiKey="YOUR_API_KEY">
      <h3>React Google Maps</h3>
      <Map zoom={9} center={position} mapId={"YOUR_MAP_ID"}>
        <AdvancedMarker position={position}>
          <Pin background={"red"} borderColor={"white"} glyphColor={"white"} />
        </AdvancedMarker>
        {open && (
          <InfoWindow position={position} onCloseClick={() => setOpen(false)}>
            <p>I'm in San Francisco</p>
          </InfoWindow>
        )}
      </Map>
    </APIProvider>
  );
}

export default App;
