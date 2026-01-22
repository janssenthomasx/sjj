/**
 * Module: Utils
 * Original ID: 38776
 * Exports: Utils
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Utils = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(635589),
l = a(377347);
t.Utils = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "InterPath",
        value: function(e, t) {

            var a = new i.HSPaveSDK.Path(e.outer),
            n = new i.HSPaveSDK.Path(t.outer),
            r = i.HSPaveSDK.ClipperService.ins.clip([a], [n], i.HSPaveSDK.ClipMode.Inter);
            if (0  ! ==   r.length) {

                var o = e.holes.map((function(e) {

                    return new i.HSPaveSDK.Path(e)
                })),
            l = t.holes.map((function(e) {

                return new i.HSPaveSDK.Path(e)
            })),
        c = i.HSPaveSDK.ClipperService.ins.clip(o, l, i.HSPaveSDK.ClipMode.Union);
        return new i.HSPaveSDK.Path(r[0].outer, c.map((function(e) {

            return e.outer
        })))
}
}
}, {

key: "getGroupFaces",
value: function(e) {

    var t = l.HSApp.App.getApp().floorplan,
    a = t.scene,
    n = t.geometryManager,
    r = [],
    o = function(t) {

        return e.includes(t.id)  &&  r.push(t), e.length   == =  r.length
    };
return a.forEachLayer((function(e) {

    e.forEachFloor((function(e) {

        o(e)  ||  (n.getFaceRoomInfo(e).wallFaces.faces.forEach((function(e) {

            o(e)
        })), i.HSCore.Util.Floor.findInteriorWallsInFloor(e).forEach((function(e) {

        e.forEachFace((function(e) {

            o(e)
        }))
})))
}))
})), r
}
}])
}()
}
