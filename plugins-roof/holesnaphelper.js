/**
 * Module: HoleSnapHelper
 * Original ID: 368462
 * Exports: HoleSnapHelper
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HoleSnapHelper = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = n(635589),
d = n(661939),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(815362));

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.HoleSnapHelper = function(e) {

    function t() {

        return (0, o.default)(this, t),
        f(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "_getSnapObjs",
        value: function() {

            this._posEntities = this._filter();
            var e = HSApp.App.getApp().floorplan.scene.outdoorLayer,
            t = this.currentLayer   == =  e;
            this._snapGeometries = this._extractSnapGeom(this._posEntities, {

                includeRoomCurves: t
            })
    }
}, {

key: "_filter",
value: function() {

    var e = {

        walls: [],
        structures: [],
        beams: [],
        holes: [],
        room: void 0
    };
return e.room = c.HSCore.Util.Room.getRoomContentIn(this.currentMaster, this.currentLayer), e.room ? this._filter_inroom(e.room, e) : this._filter_outroom(this.currentLayer, e), e
}
}, {

key: "inOutdoorLayer",
value: function(e) {

    if (!c.HSCore.Util.Content.isSlabOpening(this.currentMaster)) return !1;
    var t = HSApp.App.getApp().floorplan.scene.outdoorLayer,
    n = Object.values(t.slabs).map((function(e) {

        return new p.Loop(e.path.outer)
    })),
a = new p.Vector2(e);
return n.some((function(e) {

    return p.MathAlg.PositionJudge.ptToLoop(a, e).type   == =  p.MathAlg.PtLoopPositonType.IN
}))
}
}, {

key: "reClacLayer",
value: function() {

    if (this.currentMaster instanceof c.HSCore.Model.Hole  &&  c.HSCore.Util.Content.isSlabOpening(this.currentMaster)) {

        var e = HSApp.App.getApp().floorplan.scene.outdoorLayer,
        t = this.inOutdoorLayer(this.currentMaster);
        if (this.currentLayer  ! ==   e  ||  t) this.currentLayer  ! ==   e  &&  t  &&  this.resetCurrentLayer(e);
        else {

            var n = HSApp.App.getApp().floorplan.scene.activeLayer;
            this.resetCurrentLayer(n)
        }
}
}
}, {

key: "resetCurrentLayer",
value: function(e) {

    this.currentLayer = e, this._posEntities = {

        walls: [],
        structures: [],
        beams: [],
        holes: [],
        room: void 0
    }, this._snapGeometries = []
}
}])
}(d.SnapHelper)
}
