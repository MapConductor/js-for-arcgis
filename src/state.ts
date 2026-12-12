// Native-safe entry point: only the plain-data view state and design types, with no static
// import of `@arcgis/core` (the web-only Esri JS API). The root barrel pulls in
// `ArcGISMapProvider`, which imports `@arcgis/core` at module scope - fine for bundlers
// targeting a browser, but Metro/Hermes evaluates that eagerly and `@arcgis/core` uses
// browser globals that don't hold up in React Native. react-for-arcgis's `./state` (used by
// reactnative-for-arcgis) can re-export from here.
export {
  ArcGISDesign,
  type ArcGISDesignType,
  type ArcGISDesignTypeInterface,
} from './ArcGISMapDesign';
export {
  ArcGISMapViewState,
  type ArcGISMapViewStateInterface,
  type ArcGISMapViewStateParams,
  type ArcGISViewState,
  type ArcGISViewStateOptions,
} from './ArcGISMapViewState';
