/**
 * Module: NativeClipperLibLoadedFormat
 * Original ID: 58829
 * Exports: NativeClipperLibLoadedFormat, NativeClipperLibRequestedFormat, PointInPolygonResult, EndType, JoinType, PolyType, ClipType, PolyFillType
 */

(A, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NativeClipperLibLoadedFormat = t.NativeClipperLibRequestedFormat = t.PointInPolygonResult = t.EndType = t.JoinType = t.PolyType = t.ClipType = t.PolyFillType = void 0,
function(A) {

    A.EvenOdd = "evenOdd",
    A.NonZero = "nonZero",
    A.Positive = "positive",
    A.Negative = "negative"
}(t.PolyFillType  ||  (t.PolyFillType = {
})),
function(A) {

    A.Intersection = "intersection",
    A.Union = "union",
    A.Difference = "difference",
    A.Xor = "xor"
}(t.ClipType  ||  (t.ClipType = {
})),
function(A) {

    A.Subject = "subject",
    A.Clip = "clip"
}(t.PolyType  ||  (t.PolyType = {
})),
function(A) {

    A.Square = "square",
    A.Round = "round",
    A.Miter = "miter"
}(t.JoinType  ||  (t.JoinType = {
})),
function(A) {

    A.ClosedPolygon = "closedPolygon",
    A.ClosedLine = "closedLine",
    A.OpenButt = "openButt",
    A.OpenSquare = "openSquare",
    A.OpenRound = "openRound"
}(t.EndType  ||  (t.EndType = {
})),
function(A) {

    A[A.Outside = 0] = "Outside",
    A[A.Inside = 1] = "Inside",
    A[A.OnBoundary = -1] = "OnBoundary"
}(t.PointInPolygonResult  ||  (t.PointInPolygonResult = {
})),
function(A) {

    A.WasmWithAsmJsFallback = "wasmWithAsmJsFallback",
    A.WasmOnly = "wasmOnly",
    A.AsmJsOnly = "asmJsOnly"
}(t.NativeClipperLibRequestedFormat  ||  (t.NativeClipperLibRequestedFormat = {
})),
function(A) {

    A.Wasm = "wasm",
    A.AsmJs = "asmJs"
}(t.NativeClipperLibLoadedFormat  ||  (t.NativeClipperLibLoadedFormat = {
}))
}
