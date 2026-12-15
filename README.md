# Map Marker — Saved Locations Prototype

A small, legacy React prototype that demonstrates address lookup, a Google Maps marker, and a list of saved favorite locations.

## Features

- Search for an address using Google Maps geocoding
- Center the map and place a marker at the selected location
- Save and remove favorite addresses
- Persist favorites in browser `localStorage`
- Reopen a saved location from the favorites list
- Display relative save times with Moment.js

## Built With

- React 0.13
- Browserify and Reactify
- GMaps.js
- Google Maps JavaScript API / Geocoding
- Moment.js
- Bootstrap 3 styles

## Project Location

The application source is inside the `map/` directory.

## Setup

1. Change into the project folder:

```bash
cd map
```

2. Install the dependencies:

```bash
npm install
``

3. Configure a Google Maps API key in `index.html`. Use a restricted key with only the required Maps JavaScript and Geocoding APIs enabled. Do not commit a real unrestricted key.

4. Generate the browser bundle:

```bash
npm run watch
``

5. Serve the `map/` directory with a local web server and open `index.html`. The page loads the generated `compiled.js` bundle.

## Important Compatibility Note

This is an older learning project using React 0.13 and Browserify/Reactify. Its dependencies and build setup are dated, so a modern Node.js environment may require compatibility work. Review and test the build before treating it as a production-ready application.

## Future Improvements

- Upgrade to a supported React version and modern build tooling.
- Add clear loading and geocoding error states.
- Add tests for saving, removing, and restoring favorite locations.
- Move map configuration into a safer deployment setup and restrict API credentials.
