# Third-party notices

## Excalidraw

FlowSketch uses `@excalidraw/excalidraw` (upstream: https://github.com/excalidraw/excalidraw) as its React canvas engine. FlowSketch is an independent application and is not affiliated with the upstream project; this package attribution is included for license compliance. The product does not use upstream branding or logo assets.

The package declares the MIT License. The following copyright and license notice applies to the bundled canvas engine and must be retained when redistributing it.

### MIT License

Copyright (c) 2020 Excalidraw

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Other declared packages

- React and React DOM: MIT License.
- Vite and Tailwind CSS: MIT License.
- Lucide React: ISC License.
- TypeScript: Apache License 2.0.

Keep each package's license file and any required notices from the installed dependency tree with redistributed builds. The required canvas engine's generated runtime is checked in under `src/legacy-runtime/`.

## Visual asset catalog

The illustrations in `src/libraryAssets.ts` are self-contained SVG artwork authored for FlowSketch and bundled locally. Brand vector paths available in Simple Icons are included from `simple-icons` (CC0-1.0); see the package license and [Simple Icons legal disclaimer](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md). The remaining marks and diagram shapes are original simplified artwork authored for FlowSketch. Product names and marks remain the property of their respective owners. Before redistributing official cloud-provider architecture artwork, review the current terms: [AWS Architecture Icons](https://aws.amazon.com/architecture/icons/) and [Azure Architecture Icons](https://learn.microsoft.com/en-us/azure/architecture/icons/).

## Uiverse animated button

The animated arrow button in the bundled runtime is adapted from [gharsh11032000 / loud-chicken-53](https://uiverse.io/gharsh11032000/loud-chicken-53), by Harsh Gupta, under the MIT License. Copyright (c) 2026 gharsh11032000 (Harsh Gupta).

## Landing motion asset

`public/media/spiral-zig-zag-background.mp4` is the local animated background asset used by the landing and account pages. It is served locally and does not make a third-party video request.
