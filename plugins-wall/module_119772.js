/**
 * Module: module_119772
 * Original ID: 119772
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944));

function r(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return l(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
s = !1;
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

    s = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function l(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
t.default = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "buildWall",
        value: function(e, t) {

            if (e  &&  e.length) {

                var n, i = HSApp.App.getApp().floorplan.scene.activeLayer,
                a = r(e);
                try {

                    for (a.s(); !(n = a.n()).done;) {

                        var o, l, s = n.value,
                        c = s.start,
                        u = s.end,
                        d = s.thickness,
                        p = s.extentionInfo,
                        g = new HSMath.Line2d(c, u),
                        h = null  ! ==   (o = null  ! ==   (l = null  ==  p ? void 0 : p.height)  &&  void 0  ! ==   l ? l : t)  &&  void 0  ! ==   o ? o : HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT,
                        f = HSCore.Model.Wall.create(g, d, h, void 0, void 0, null  ==  p ? void 0 : p.bearing, HSCore.Model.WallMode.Middle);
                        HSCore.Util.TgWall.createWallJoints(f), HSCore.Util.TgWall.processWallsJoints([f]), i.addChild(f)
                    }
            } catch (e) {

            a.e(e)
        } finally {

        a.f()
    }
HSCore.Util.TgWall.updateLayer(i)
}
}
}, {

key: "buildSingleWall",
value: function(e) {

    var t = e.start,
    n = e.end,
    i = {

        wallPath: [t, n],
        wallWidth: e.thickness,
        firstWall: this._pickNGWall(t),
        lastWall: this._pickNGWall(n),
        extentionInfo
    },
a = HSApp.App.getApp().cmdManager,
o = HSFPConstants.CommandType.CreateFreeformNGWall,
r = a.createCommand(o, ["centerMode"]);
r.showGizmo = !1, a.cancel(), a.execute(r), a.receive("gizmo.createwall", i), a.complete()
}
}, {

key: "_pickNGWall",
value: function(e) {

    var t = {
    },
n = HSApp.App.getApp(),
i = n.activeView.displayList;
return n.floorplan.scene.activeLayer.forEachWall((function(n) {

    if (2  ! ==   Object.keys(t).length  &&  n.isValid()  &&  !HSCore.Util.Wall.isArcWall(n)) {

        var a = i[n.id];
        if (a  &&  a.geometry) {

            var o = a.geometry;
            o  &&  HSCore.Util.Math.isPointOnPolygon(e, o)  &&  (t[n.id] = n)
        }
}
})), Object.values(t)
}
}, {

key: "_pickWall",
value: function(e) {

    var t = {
    },
n = HSApp.App.getApp(),
i = n.floorplan,
a = n.activeView.displayList;
i.forEachWall((function(n) {

    if (2  ! ==   Object.keys(t).length  &&  n.isValid()  &&  !HSCore.Util.Wall.isArcWall(n)) {

        var i = a[n.id];
        if (i  &&  i.geometry) {

            var o = i.geometry;
            o  &&  HSCore.Util.Math.isPointOnPolygon(e, o)  &&  (t[n.id] = n)
        }
}
}));
var o = [];
for (var r in t) o.push(t[r]);
return o
}
}])
}()
}
