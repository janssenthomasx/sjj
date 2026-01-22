/**
 * Module: DiffTool
 * Original ID: 617057
 * Exports: DiffTool
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffTool = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589),
l = n(815362),
s = n(584488),
c = n(401800),
d = n(939473),
u = n(900004),
p = n(2632);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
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
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.DiffTool = function() {

    return (0, i.default)((function e(t, n) {

        (0, o.default)(this, e), this._originFloorPlan = void 0, this._currentFloorPlan = void 0, this._originalFloorplanInfo = void 0, this._currentFloorplanInfo = void 0, this._originFloorPlan = t, this._currentFloorPlan = n, this._originalFloorplanInfo = new s.FloorplanInfo(this._originFloorPlan), this._currentFloorplanInfo = new s.FloorplanInfo(this._currentFloorPlan)
    }), [{

        key: "compute",
        value: function() {

            var e = this._currentFloorPlan.scene.activeLayer,
            t = r.HSCore.Util.Layer.getLayerIndex(e);
            this._currentFloorplanInfo.computeWallDiff(this._originalFloorplanInfo, t), this._originalFloorplanInfo.computeWallDiff(this._currentFloorplanInfo, t), this._currentFloorplanInfo.computeOpeningDiff(this._originalFloorplanInfo, t), this._originalFloorplanInfo.computeOpeningDiff(this._currentFloorplanInfo, t), this._currentFloorplanInfo.computeStructureDiff(this._originalFloorplanInfo, t), this._originalFloorplanInfo.computeStructureDiff(this._currentFloorplanInfo, t)
        }
}, {

key: "isOriginalLayerExist",
value: function(e) {

    return this._originalFloorplanInfo.getLayerWallInfos(e).length > 0
}
}, {

key: "getCurrentLayerIndex",
value: function() {

    var e = this._currentFloorPlan.scene.activeLayer;
    return r.HSCore.Util.Layer.getLayerIndex(e)
}
}, {

key: "getRemovedWallOutlines",
value: function(e) {

    var t = this._originalFloorplanInfo.getWallInfoById(e);
    return t ? t.getNonOverlappedOutlines() : []
}
}, {

key: "getNewWallOutlines",
value: function(e) {

    var t = this._currentFloorplanInfo.getWallInfoById(e);
    return t ? t.getNonOverlappedOutlines() : []
}
}, {

key: "getNewWallOpeings",
value: function() {

    return this._originalFloorplanInfo.getModifiedOpeningInfos()
}
}, {

key: "getRemovedWallOpeings",
value: function() {

    return this._currentFloorplanInfo.getModifiedOpeningInfos()
}
}, {

key: "getRemovedWallData",
value: function(e) {

    var t = this._originalFloorplanInfo.getWallInfoById(e);
    return t ? t.getNonOverlappedData() : []
}
}, {

key: "getNewWallData",
value: function(e) {

    var t = this._currentFloorplanInfo.getWallInfoById(e);
    return t ? t.getNonOverlappedData() : []
}
}, {

key: "isRemovedContent",
value: function(e) {

    var t = this._currentFloorplanInfo.findContentByProperties(e);
    return t  ||  (t = this._currentFloorplanInfo.findOpeningByProperties(e)), !t
}
}, {

key: "isNewContent",
value: function(e) {

    var t = this._originalFloorplanInfo.findContentByProperties(e);
    return t  ||  (t = this._originalFloorplanInfo.findOpeningByProperties(e)), !t
}
}, {

key: "getNewStructures",
value: function() {

    var e = this.getCurrentLayerIndex();
    return this._currentFloorplanInfo.getLayerStructureInfos(e).filter((function(e) {

        return e.isRemoveAdd
    }))
}
}, {

key: "getRemoveStructures",
value: function() {

    var e = this.getCurrentLayerIndex();
    return this._originalFloorplanInfo.getLayerStructureInfos(e).filter((function(e) {

        return e.isRemoveAdd
    }))
}
}, {

key: "getDiffCWData",
value: function() {

    var e = this._currentFloorPlan.scene.rootLayer,
    t = this._originFloorPlan,
    n = this._getCWDiffContents(e),
    a = {

        diffContents: n.diffTube,
        origFloorplan: t
    },
o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ConcealedWorkV2);
if (o) {

    var i = o.getHelper().getCWDiffData(e, a),
    r = this._getCWDiffDataNotTube(n.diffNotTube),
    l = {

        diffItems: i.diffItems.concat(r.diffItems)
    };
return l.diffItems.length > 0  &&  this._createDiffCWModel(e, l), l
}
}
}, {

key: "_getCWDiffDataNotTube",
value: function(e) {

    var t, n = [],
    a = g(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var o = t.value,
            i = o.type,
            s = o.src,
            c = o.dest,
            d = r.HSCore.Util.Layer.getEntityBaseHeight(s),
            u = r.HSCore.Util.Layer.getEntityBaseHeight(c),
            p = d + s.z + s.ZSize / 2,
            f = u + c.z + c.ZSize / 2,
            h = {

                x: s.x,
                y: s.y,
                z: p > d ? p : d
            },
        m = {

            x: c.x,
            y: c.y,
            z: f > u ? f : u
        },
    y = new l.Line3d(h, m),
    _ = {

        destId: c.id,
        route: {

            type: i,
            srcId: s.id,
            destId: c.id,
            path: [y],
            length: y.getLength()
        }
};
n.push(_)
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return {

    diffItems: n
}
}
}, {

key: "_createDiffCWModel",
value: function(e, t) {

    var n = new d.DiffCW,
    a = [];
    t.diffItems.forEach((function(e) {

        var t = new u.DiffCWRoute;
        t.setParams(e.route), a.push(t), e.route.id = t.id
    })), n.addDiffTubes(a), t.id = n.id, e.addChild(n)
}
}, {

key: "_getCWDiffContents",
value: function(e) {

    var t = e  ||  this._currentFloorPlan.scene.rootLayer,
    n = this._originalFloorplanInfo.getCWContents(t),
    a = this._currentFloorplanInfo.getCWContents(t),
    o = [],
    i = [];
    if (!n  ||  !a) return {

        diffTube: o,
        diffNotTube: i
    };
for (var s = function(e, n, a) {

    var s, d = g(a);
    try {

        var u = function() {

            var a = s.value,
            d = r.HSCore.Util.Room.getRoomsContentIn(a, t);
            if (1  ! ==   d.length) return 0;
            var u = d[0],
            g = n.filter((function(e) {

                return p.DiffToolUtil.isPointInRoom(e, u)
            }));
        if (0   == =  g.length) return 0;
        var f = new l.Vector2(a);
        if (g.filter((function(e) {

            return r.HSCore.Util.Math.isZero(f.distanceTo(e))
        })).length > 0) return 0;
    var h = 0,
    m = void 0;
    if (g.forEach((function(e) {

        var t = f.distanceTo(e);
        t > 0  &&  (!m  ||  t < h)  &&  (m = e, h = t)
    })), !m) return 0;
switch (e) {

    case c.DiffCWNotTubeType.GassMeter:
    case c.DiffCWNotTubeType.WaterMeter:
    case c.DiffCWNotTubeType.BasinWallRow:
    case c.DiffCWNotTubeType.ToiletWallRow:
    p.DiffToolUtil.isContentsOnSameRoomOutline([m, a], u)  &&  i.push({

        type: e,
        src: m,
        dest: a
    });
break;
case c.DiffCWNotTubeType.FloorDrain:
case c.DiffCWNotTubeType.ToiletFloorHole:
case c.DiffCWNotTubeType.PlatformDrainage:
p.DiffToolUtil.isLine2dCrossStructure(new l.Line2d(m, a), u)  ||  i.push({

    type: e,
    src: m,
    dest: a
});
break;
case r.HSCore.Model.CWColdWaterComp.Type:
case r.HSCore.Model.CWHotWaterComp.Type:
case r.HSCore.Model.CWStrongElecComp.Type:
case r.HSCore.Model.CWWeakElecComp.Type:
o.push({

    type: e,
    src: m,
    dest: a
})
}
};
for (d.s(); !(s = d.n()).done;) u()
} catch (e) {

d.e(e)
} finally {

d.f()
}
}, d = 0, u = Array.from(n.keys()); d < u.length; d++) {

var f = u[d],
h = n.get(f),
m = a.get(f);
if (h  &&  m)
for (var y = 0, _ = Array.from(h.keys()); y < _.length; y++) {

    var v = _[y],
    C = h.get(v),
    b = m.get(v);
    C  &&  b  &&  (C.length > 0  &&  b.length > 0  &&  s(f, C, b))
}
}
return {

    diffTube: o,
    diffNotTube: i
}
}
}, {

key: "_getCWOriginContent",
value: function(e, t) {

    var n, a = g(this._originalFloorplanInfo.getCWContents(t).values());
    try {

        for (a.s(); !(n = a.n()).done;)
        for (var o = n.value, i = Array.from(o.values()), r = 0, l = i; r < l.length; r++) {

            var s, c = g(l[r]);
            try {

                for (c.s(); !(s = c.n()).done;) {

                    var d = s.value;
                    if (d.id   == =  e) return d
                }
        } catch (e) {

        c.e(e)
    } finally {

    c.f()
}
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
}
}])
}()
}
