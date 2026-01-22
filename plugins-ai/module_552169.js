/**
 * Module: module_552169
 * Original ID: 552169
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.updateCameraPositionName = t.snapshotWidth = t.snapshotHeight = t.getClipData = t.getClipBound = void 0;
var a = n(403381),
o = t.snapshotWidth = 508,
i = t.snapshotHeight = 288,
r = t.getClipBound = function(e, t, n) {

    var r = function(e, t) {

        if (e / t > o / i) {

            var n = t * o / i;
            return [e / 2 - n / 2,
                0,
                n,
                t]
        }
    var a = e * i / o;
    return [0,
        (t - a) / 2,
        e,
        a]
}(e, t),
l = Math.floor(r[2]),
s = Math.floor(r[3]),
c = Math.floor(r[0]),
u = Math.floor(r[1]);
return (0, a.getApp)().is3DViewActive()  &&  !n  &&  (c  *=  window.devicePixelRatio, u  *=  window.devicePixelRatio, l  *=  window.devicePixelRatio, s  *=  window.devicePixelRatio),
[c,
    u,
    l,
    s]
};
t.getClipData = function(e, t, n, a, o, i) {

    var l = r(t, n),
    s = HSApp.Util.Image.clip(e, l[0] + i, l[1], l[2], l[3]);
    e.xRelease();
    s.toDataURL();
    s.xAppendDbgInfo("Screenshot.Clip;
    ");
    var c = HSCore.Util.ObjectPool.getInstance().get("Canvas");
    c.width = a,
    c.height = o,
    c.getContext("2d").drawImage(s, 0, 0, a, o);
    var u = c.toDataURL("image/png");
    return s.xRelease(),
    c.xRelease(),
    u
},
t.updateCameraPositionName = function(e, t) {

    var n = (0, a.getCameraPositions)();
    n.forEach((function(o) {

        o.id   == =  e  &&  (o.name = t, (0, a.setCameraPositions)(n))
    }))
}
}
