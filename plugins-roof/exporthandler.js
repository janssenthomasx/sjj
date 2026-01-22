/**
 * Module: ExportHandler
 * Original ID: 580752
 * Exports: ExportHandler, XSize, YSize, ZSize
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExportHandler = void 0;
var r = a(n(416996)),
o = a(n(797560)),
i = a(n(684190)),
s = a(n(999944)),
l = n(518193),
u = n(635589);

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function p(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var g = function() {

    return (0, s.default)((function e() {

        (0, i.default)(this, e)
    }), null, [{

        key: "_getRoomArea",
        value: function(e) {

            var t = 0,
            n = l.HSApp.App.getApp().geometryManager.getGeometry(e);
            if (n  &&  n.length > 0) {

                n.push(n[0]);
                var a = u.HSCore.Util.Geometry.getMassProperties(n);
                t = Math.abs(a[0])
            }
        return t
    }
}, {

key: "_getSeekId",
value: function(e, t, n) {

    if (void 0  ! ==   e.seekId)
    if (e.paintData  &&  e.paintData.mixpaint  &&  e.paintData.mixpaint.data  &&  e.paintData.mixpaint.data.paints)
    for (var a = 0; a < e.paintData.mixpaint.data.paints.length; a++) {

        var r = e.paintData.mixpaint.data.paints[a].material;
        if (r  &&  r.seekId) {

            var o = r.seekId.toUpperCase();
            this.seekIdReg.test(o)  &&  (t[r.seekId]  ||  (n.push(r.seekId), t[r.seekId] = !0))
        }
} else if (e.seekId) {

var i = e.seekId.toUpperCase();
this.seekIdReg.test(i)  &&  (t[e.seekId]  ||  (n.push(e.seekId), t[e.seekId] = !0))
}
}
}, {

key: "getExportInfo",
value: function() {

    var e = this,
    t = l.HSApp.App.getApp(),
    n = [],
    a = [],
    o = [];
    t.floorplan.forEachRoom((function(t) {

        var n = t.dump()[0];
        n  &&  o.push(f(f({
        }, n), {
    }, {

    area: e._getRoomArea(t)
}))
})), t.floorplan.forEachContent((function(e) {

var t = e.dump()[0];
if (t) {

    var a = u.HSCore.Util.Room.getRoomContentIn(e);
    a  &&  (t.roomId = a.ID), t.XSize = e.XSize, t.YSize = e.YSize, t.ZSize = e.ZSize, t.materialList = [];
    var o, i = c(e.materialsMap);
    try {

        for (i.s(); !(o = i.n()).done;) {

            var s = (0, r.default)(o.value, 2),
            l = s[0],
            d = s[1];
            t.materialList.push({

                partKey: l,
                seekId: d.seekId,
                name: d.name
            })
    }
} catch (e) {

i.e(e)
} finally {

i.f()
}
n.push(t), e.Class   == =  u.HSConstants.ModelClass.DAssembly  &&  Object.values(e.children).forEach((function(e) {

    var a = e.dump()[0];
    a  &&  (a.roomId = t.roomId, n.push(a))
}))
}
})), t.floorplan.forEachOpening((function(e) {

var t = e.dump()[0];
if (t) {

    var a, r = e.getHost();
    if (r  &&  r.instanceOf(u.HSConstants.ModelClass.NgWall)) {

        var o = r.getValidCoEdge ? r.getValidCoEdge() : r;
        o  &&  (a = o.getParentRoom())
    }
a  &&  (t.roomId = a.ID), n.push(t)
}
}));
var i = {
},
s = t.floorplan.lightgroups;
return t.floorplan.scene.forEachLayer((function(n) {

    Object.keys(s).forEach((function(e) {

        var t = s[e];
        t  &&  t.members.forEach((function(e) {

            if (void 0  ! ==   e.x  &&  void 0  ! ==   e.y  &&  void 0  ! ==   e.z) {

                var t = e.dump()[0];
                if (t) {

                    var n = u.HSCore.Util.Room.getRoomContentIn(e);
                    n  &&  (t.roomId = n.ID), a.push(t)
                }
        }
}))
}));
var r = t.geometryManager.getLayerInfo(n);
n.forEachFloor((function(t) {

    var a = {
    },
o = [],
s = r.getFloorRoomInfo(t);
s  &&  s.ceilingFace  &&  s.ceilingFace.material  &&  e._getSeekId(s.ceilingFace.material, a, o), s  &&  s.floor  &&  s.floor.material  &&  e._getSeekId(s.floor.material, a, o), s  &&  s.wallFaces  &&  s.wallFaces.faces  &&  s.wallFaces.faces.forEach((function(t) {

    t  &&  t.material  &&  e._getSeekId(t.material, a, o)
})), n.forEachContent((function(n) {

n instanceof u.HSCore.Model.CustomizedModel  &&  u.HSCore.Util.Room.isEntityInRoom(n, t)  &&  n.getMaterialData().forEach((function(t) {

    if (t) {

        var n = t.seekId;
        if (n  &&  "c53afd8f-6b30-4d1b-8454-0138ff5d7147"  ! ==   n  &&  !a[n]) {

            var r = n.toUpperCase();
            e.seekIdReg.test(r)  &&  (o.push(n), a[n] = !0)
        }
}
}))
})), i[t.ID] = o
}))
})), {

contentList: n,
lightList: a,
roomList: o,
roomIdMaterialMap: i
}
}
}, {

key: "getDesignInfo",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = this.getExportInfo(),
    n = t.contentList,
    a = t.lightList,
    r = t.roomList,
    o = t.roomIdMaterialMap,
    i = u.HSConstants,
    s = [i.ModelClass.Window, i.ModelClass.CornerWindow, i.ModelClass.CornerFlatWindow, i.ModelClass.POrdinaryWindow, i.ModelClass.ParametricWindow, i.ModelClass.BayWindow];
    return "61cd47b78148"   == =  u.HSCore.Doc.FloorplanMeta.magic  &&  (s = [u.HSConstants.ModelClass.NgWindow, u.HSConstants.ModelClass.NgCornerWindow, u.HSConstants.ModelClass.NgCornerFlatWindow, u.HSConstants.ModelClass.NgPOrdinaryWindow, u.HSConstants.ModelClass.NgParametricWindow, u.HSConstants.ModelClass.NgBayWindow]), {

        timeCreated: Date.now(),
        count: r.length,
        room: r.map((function(t) {

            var r = [],
            i = [],
            l = [],
            u = [];
            if (n.forEach((function(e) {

                if (e.roomId   == =  t.id) {

                    r.push(e.seekId);
                    var n = {

                        XSize: e.XSize,
                        YSize: e.YSize,
                        ZSize: e.ZSize,
                        seekId: e.seekId,
                        materialList: e.materialList  ||  []
                    };
                e.flip  &&  (n.flip = e.flip), u.push(n), s.includes(e.Class)  &&  l.push(e)
            }
    })), a.forEach((function(e) {

    e.roomId   == =  t.id  &&  i.push(e)
})), !e) {

var c = new Set;
r.forEach((function(e) {

    return c.add(e)
})), r = Array.from(c)
}
return {

    id: t.id,
    roomType: t.roomType,
    roomTypeDisplayName: t.roomTypeDisplayName  ||  "",
    area: t.area,
    seekIdList: r,
    lightList: i,
    windowList: l,
    contentList: u,
    materialList: o[t.id]
}
}))
}
}
}])
}();
g.seekIdReg = /^[A-Z0-9]{
    8
}-[A-Z0-9]{
4
}-[A-Z0-9]{
4
}-[A-Z0-9]{
4
}-[A-Z0-9]{
12
}$/;
t.ExportHandler = function() {

    return (0, s.default)((function e() {

        (0, i.default)(this, e)
    }), null, [{

        key: "exportRoomDetailInfo",
        value: function() {

            var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
            return g.getDesignInfo(e)
        }
}])
}()
}
