// The framework-independent half of the ArcGIS provider: provider, controller,
// overlay controllers and renderers, designs, view state and zoom/scale
// conversion. A UI binding (`vue-for-arcgis`, and later `react-for-arcgis`)
// adds only its map view components on top. See VUE_PORT.md.
//
// Moved out of react-for-arcgis without changes, except that the React view,
// its props type and `useArcGISViewState` (a React hook) stay with the React
// binding.
export { ArcGISMapProvider } from './ArcGISMapProvider';
export {
  ArcGISMapViewController,
  arcGISScaleToZoom,
  arcGISZoomToScale,
} from './ArcGISMapViewController';
export type { ArcGISDesignTypeChangeHandler } from './ArcGISMapViewController';
export { ArcGISDesign } from './ArcGISMapDesign';
export type { ArcGISDesignType, ArcGISDesignTypeInterface } from './ArcGISMapDesign';
export type { ArcGISConfig, ArcGISMapViewInitOptions } from './ArcGISMapConfig';
export * from './ArcGISTypeAlias';
export * from './zoom';
export {
  ArcGISMapViewState,
  type ArcGISMapViewStateInterface,
  type ArcGISMapViewStateParams,
  type ArcGISViewState,
  type ArcGISViewStateOptions,
} from './ArcGISMapViewState';
