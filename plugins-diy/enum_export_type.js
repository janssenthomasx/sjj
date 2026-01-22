/**
 * Module: ENUM_EXPORT_TYPE
 * Original ID: 284218
 * Exports: OpeningName, ENUM_EXPORT_TYPE
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getExportSetting = t.OpeningName = t.ENUM_EXPORT_TYPE = void 0;
var o = a(n(873185)),
i = a(n(532915)),
r = a(n(759801)),
l = a(n(423792)),
s = t.ENUM_EXPORT_TYPE = function(e) {

    return e[e.FullPage = 0] = "FullPage",
    e[e.Thumbnail2DPage = 1] = "Thumbnail2DPage",
    e[e.Minimap = 2] = "Minimap",
    e
}({
}),
c = (t.getExportSetting = function(e) {

    var t;
    switch (e) {

        case s.FullPage:
        t = i.default;
        break;
        case s.Thumbnail2DPage:
        t = r.default;
        break;
        case s.Minimap:
        t = c(l.default)
    }
return o.default.cloneDeep(t)
}, function(e) {

var t = o.default.cloneDeep(e);
return t.fullWidth  *=  4, t.fullHeight  *=  4, t.room.typeTextSize.sizelist = t.room.typeTextSize.sizelist.map((function(e) {

    return 4 * e
})), t.wall.innerWidth  *=  4, t.wall.outerWidth  *=  4, t.window.lineWidth  *=  4, t.entry.lineWidth  *=  4, t.door.lineWidth  *=  4, t
});
t.OpeningName = function(e) {

    return e.DoubleSwingingDoor1 = "double_swinging_door1.svg",
    e.SlidingDoubleDoor = "sliding_double_door.svg",
    e.SwingingDoor = "swinging_door.svg",
    e.FoldingDoor2_2 = "folding_door2-2.svg",
    e.DoubleSwingingDoor2 = "double_swinging_door2.svg",
    e.DoorWindow = "door_window.svg",
    e.SingleWindow = "single_window.svg",
    e.BayWindow = "bay_window.svg",
    e.BayWindowTransparent = "bay_window_transparent.svg",
    e.SlidingTripleDoor = "sliding_triple_door.svg",
    e.SlidingQuadDoor = "sliding_quad_door.svg",
    e.HSCoreModelHole = "HSCore.Model.Hole",
    e
}({
})
}
