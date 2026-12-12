# @mapconductor/js-for-arcgis

The framework-independent half of the MapConductor ArcGIS provider:
provider, controller, overlay controllers and renderers, designs, view state and zoom/scale conversion. `./state` is a native-safe entry without `@arcgis/core`. UI bindings add only a map view on top:
`@mapconductor/vue-for-arcgis` today, `react-for-arcgis` later (see `../VUE_PORT.md`).

Moved out of react-for-arcgis without behaviour changes (only `index.ts`, `state.ts` and
the view-state file, which lost its React hook, differ). Until react-for-arcgis is
switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.

```shell
npm run build   # tsup (index + state)
npm test        # 68 node:test cases, no DOM needed
```
