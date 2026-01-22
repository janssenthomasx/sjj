/**
 * Module: OperationId
 * Original ID: 463412
 * Exports: RecommendedOperationTypes, OperationParamType, OperationId
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RecommendedOperationTypes = t.OperationParamType = t.OperationId = void 0;
var o,
a = i(n(797560)),
r = t.OperationId = function(e) {

    return e.Others = "Others",
    e.Undo = "Undo",
    e.Redo = "Restore",
    e.Exit = "Exit",
    e.CreateFloorplan = "Create Floor Plan",
    e.RenameRooms = "Rename Rooms",
    e.SaveDesign = "Save Design",
    e.ModelOperation = "Model Operation",
    e.LayoutRooms = "Layout",
    e.ImageTo3DModel = "Image To Model",
    e.RenderSubmit = "Render",
    e.ViewControl = "Switch Perspective",
    e.ViewAlbum = "View Album",
    e.DebugSelection = "Debug_Selection",
    e
}(r  ||  {
});
Object.freeze(r);
var s = t.RecommendedOperationTypes = (o = {
}, (0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)(o, r.CreateFloorplan, [r.LayoutRooms, r.ImageTo3DModel, r.ViewControl, r.RenderSubmit]), r.RenameRooms, [r.ImageTo3DModel, r.LayoutRooms, r.ViewControl, r.Undo]), r.ModelOperation, [r.ImageTo3DModel, r.ViewControl, r.RenderSubmit, r.Undo, r.Redo]), r.LayoutRooms, [r.LayoutRooms, r.ImageTo3DModel, r.ViewControl, r.RenderSubmit]), r.ViewControl, [r.RenderSubmit, r.ViewAlbum, r.ImageTo3DModel, r.LayoutRooms]), r.RenderSubmit, [r.RenderSubmit, r.ViewAlbum, r.Exit]), r.ViewAlbum, [r.RenderSubmit, r.Exit, r.ViewAlbum]), r.Exit, [r.LayoutRooms, r.ImageTo3DModel, r.ViewControl, r.RenderSubmit]), r.Undo, [r.Redo, r.Undo, r.ViewControl]), r.Redo, [r.Undo, r.Redo, r.ViewControl]), (0, a.default)(o, r.Others, [r.CreateFloorplan, r.ImageTo3DModel, r.LayoutRooms, r.ViewControl, r.RenderSubmit]));
Object.freeze(s);
var l = t.OperationParamType = function(e) {

    return e.Layout = "Layout",
    e.Place = "Place",
    e
}({
});
Object.freeze(l)
}
