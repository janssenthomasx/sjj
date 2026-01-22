/**
 * Module: SupportedSignalTypes
 * Original ID: 16294
 * Exports: SupportedSignalTypes, RelationshipType
 */

(e, t) => {

    "use strict";
    var o,
    i;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SupportedSignalTypes = t.RelationshipType = void 0,
(i = t.RelationshipType  ||  (t.RelationshipType = {
})).SweepPath = "SweepPath",
i.FaceVisible = "FaceVisible",
i.IsContentInRoom = "IsContentInRoom",
(o = t.SupportedSignalTypes  ||  (t.SupportedSignalTypes = {
})).Dirty = "signalDirty",
o.ChildAdded = "signalChildAdded",
o.ChildRemoved = "signalChildRemoved",
o.HostChanged = "signalHostChanged",
o.FieldChanged = "signalFieldChanged"
}
