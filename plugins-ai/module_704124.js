/**
 * Module: module_704124
 * Original ID: 704124
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.calculateOffsetToKeepSnap = function(e, t) {

    var n = {

        XScale: t.x ? t.x / e.XLength : e.XScale,
        YScale: t.y ? t.y / e.YLength : e.YScale,
        ZScale: t.z ? t.z / e.ZLength : e.ZScale
    };

function a() {

    if (!HSCore.Util.Content.isNiche(e)) return [];
    var t = e.getHost();
    if (!t) return [];
    var n = [];
    return HSCore.Util.Content.isWallNiche(e) ? n.push({

        host: t,
        direction: HSFPConstants.Direction.Y
    }) : HSCore.Util.Content.isSlabNiche(e)  &&  n.push({

    host: t,
    direction: HSFPConstants.Direction.Z
}),
n
}
var o = new i.default.VectorUtils.toTHREEVector3({

    x: e.x,
    y: e.y,
    z: e.z
}),
l = (0, r.getSnappedWalls)(e),
s = [];
l.forEach((function(e) {

    s.find((function(t) {

        return i.default.VectorUtils.isPointEqual(e.normal, t.normal, HSCore.Util.Math.defaultTolerance)
    }))  ||  s.push(e)
})),
s.forEach((function(t) {

    var a, i, l, s, c, u = (a = t.host, i = (0, r.planeDistanceBetween)(e, a) - a.width / 2, l = HSApp.Util.Wall.getWallNormalDir(a), s = i * (n.XScale / e.XScale - 1), c = i * (n.YScale / e.YScale - 1), {

        x: l.clone().multiplyScalar(s),
        y: l.clone().multiplyScalar(c)
    });
t.direction   == =  HSFPConstants.Direction.X ? o.add(u.x) : t.direction   == =  HSFPConstants.Direction.Y  &&  o.add(u.y)
})),
(0, r.getSnappedContents)(e).forEach((function(t) {

    var a = function(t) {

        var a = t.direction   == =  HSFPConstants.Direction.Y ? e.YLength / 2 : e.XLength / 2,
        o = t.normal,
        i = a * (n.XScale / e.XScale - 1),
        r = a * (n.YScale / e.YScale - 1);
        return {

            x: o.clone().multiplyScalar(i),
            y: o.clone().multiplyScalar(r)
        }
}(t);
t.direction   == =  HSFPConstants.Direction.X ? o.add(a.x) : t.direction   == =  HSFPConstants.Direction.Y  &&  o.add(a.y)
}));
var c = HSCore.Util.Room.getRoomContentIn(e),
u = (0, r.getSnappedCeiling)(e);
c  &&  (e instanceof HSCore.Model.Beam  ||  e instanceof HSCore.Model.NCustomizedBeam  ||  u)  &&  void 0  ! ==   t.z  &&  (o.z  +=  e.ZSize - t.z);
return a().forEach((function(t) {

    var a = function(t) {

        if (!HSCore.Util.Content.isNiche(e)) return;
        var a = new THREE.Vector3(0, 0, 0),
        o = e.thickness / 2,
        i = HSCore.Util.Opening.getSnapFaceType(e);
        if (HSCore.Util.Content.isWallNiche(e)) {

            switch (i) {

                case HSCore.Model.WallFaceType.left:
                a = (a = HSApp.Util.Wall.getWallNormalDir(t.host)).negate();
                break;
                case HSCore.Model.WallFaceType.right:
                a = HSApp.Util.Wall.getWallNormalDir(t.host);
                break;
                default:
                assert(!1, "niche has host wall, but has not been snapped to any face")
            }
        var r = o * (n.YScale / e.YScale - 1);
        return {

            y: a.clone().multiplyScalar(r)
        }
}
if (HSCore.Util.Content.isSlabNiche(e)) {

    switch (i) {

        case HSCore.Model.SlabFaceType.top:
        a = new THREE.Vector3(0, 0, -1);
        break;
        case HSCore.Model.SlabFaceType.bottom:
        a = new THREE.Vector3(0, 0, 1);
        break;
        default:
        assert(!1, "niche has host slab, but has not been snapped to any face")
    }
var l = o * (n.ZScale / e.ZScale - 1);
return {

    z: a.clone().multiplyScalar(l)
}
}
}(t);
t.direction   == =  HSFPConstants.Direction.Y ? o.add(a.y) : t.direction   == =  HSFPConstants.Direction.Z  &&  o.add(a.z)
})),
{

    x: -(o.x - e.x),
    y: -(o.y - e.y),
    z: o.z - e.z
}
},
t.getNumberWithStep = function(e, t, n) {

    var a = +Math.round(e * Math.pow(10, 3)),
    o = +Math.round(n.min * Math.pow(10, 3)),
    i = +Math.round(n.max * Math.pow(10, 3)),
    r = +t * Math.pow(10, 3),
    l = (a - o) % r;
    a  -=  l,
    l  >=  r / 2  &&  (a  +=  r);
    a < o  &&  (a = o);
    a > i  &&  (a = i);
    return a = +a / Math.pow(10, 3).toFixed(3)
},
t.getTargetSize = function(e, t, n) {

    var a = Object.entries(t);
    if (e.isFlagOn(HSCore.Model.ContentFlagEnum.LengthWidthLocked)  &&  !e.isFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked)  &&  1  ==  a.length  &&  2  ==  a[0].length  &&  "z"  ==  a[0][0]) {

        var i = t;
        return i.x = e.XSize,
        i.y = e.YSize,
        i.z = e.ZSize,
        i
    }
var l = a.reduce((function(e, t) {

    var n = (0, o.default)(t, 2),
    a = n[0],
    i = n[1];
    return i < r.CONTENT_MINIMUM_VALID_SIZE ? e[a] = r.CONTENT_MINIMUM_VALID_SIZE : e[a] = i, e
}), {
});
e.isFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked)  &&  (n = ["x", "y", "z"]);
e.isFlagOn(HSCore.Model.ContentFlagEnum.LengthWidthLocked)  &&  !e.isFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked)  &&  (n = ["x", "y"]);
if (!n  ||  0   == =  n.length) return l;
if (3   == =  a.length  ||  0   == =  a.length) return l;
var s = Object.entries(l)[0];
l = (0, r.calcTargetSizeWithProportionLocked)(e, s);
var c = Object.entries(l).filter((function(e) {

    return n.includes(e[0])
})).reduce((function(e, t) {

return t[1] < e[1] ? t : e
}));
c[1] < r.CONTENT_MINIMUM_VALID_SIZE  &&  (c[1] = r.CONTENT_MINIMUM_VALID_SIZE, l = (0, r.calcTargetSizeWithProportionLocked)(e, c));
3  ! ==   n.length  &&  (l = Object.entries(l).filter((function(e) {

    return n.includes(e[0])
})).reduce((function(e, t) {

return e[t[0]] = t[1], e
}), {
}));
return l
};
var o = a(n(416996)),
i = a(n(565274)),
r = n(527821)
}
