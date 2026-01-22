/**
 * Module: OpeningDimension
 * Original ID: 366757
 * Exports: OpeningDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningDimension = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(497520)),
d = n(367441),
p = n(635589);

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.OpeningDimension = function(e) {

    function t(e, n, i) {

        return (0, a.default)(this, t),
        h(this, t, [e, n, i, void 0, new g(i, e)])
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "_getRoomHeight",
        value: function() {

            return this.content.host.height3d
        }
}, {

key: "getCollisionPointToStructure",
value: function(e) {

    var t = void 0,
    n = Number.MAX_SAFE_INTEGER;
    return HSApp.App.getApp().floorplan.scene.activeLayer.structureFaces.forEach((function(i) {

        var o, a = null   == =  (o = i.faceInfo)  ||  void 0   == =  o ? void 0 : o.curve;
        if (a) {

            var r = new d.Vector3(a.getStartPt().x, a.getStartPt().y, 0),
            s = new d.Vector3(a.getEndPt().x, a.getEndPt().y, 0),
            l = new d.Line3(r, s),
            c = T3Dx.Three2T3d.convertT3DLine3ToThree(e),
            u = T3Dx.Three2T3d.convertT3DLine3ToThree(l),
            h = GeLib.LineUtils.getIntersectionInfo2(c, u);
            h  &&  h.intersect  &&  h.param1  >=  1 - p.HSCore.Util.Math.defaultTolerance  &&  p.HSCore.Util.Math.isInRange(h.param2, 0, 1)  &&  n > h.param1  &&  (n = h.param1, t = {

                intersect: (new d.Vector3).copyFrom(h.intersect),
                param1: h.param1,
                line: l,
                param2: h.param2,
                type: "wall"
            })
    }
})), t
}
}, {

key: "forEachCollisionContent",
value: function(e) {

    var t = this.content,
    n = t.host;
    t instanceof p.HSCore.Model.Opening  &&  n instanceof p.HSCore.Model.Wall  &&  n.forEachOpening((function(t) {

        e(t)
    }))
}
}, {

key: "getLinearDimensionDataByType",
value: function(e) {

    var t, n, i, o, a, r, s, l, c, u, h = this,
    f = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0
    },
g = this.content.XSize / 2,
m = this.content.YSize / 2;
switch (e) {

    case HSApp.View.T3d.LinearDimensionType.top:
    s = this.content.localSpaceToModelSpace({

        x: -g,
        y: m
    }), t = new d.Vector3(s.x, s.y, this.content.z + this.content.ZSize), n = new d.Vector3(t.x, t.y, this._getRoomHeight());
break;
case HSApp.View.T3d.LinearDimensionType.bottom:
s = this.content.localSpaceToModelSpace({

    x: -g,
    y: m
}), t = new d.Vector3(s.x, s.y, this.content.z), n = new d.Vector3(t.x, t.y, 0);
break;
case HSApp.View.T3d.LinearDimensionType.left:
if (i = this.content.localSpaceToModelSpace({

    x: -g,
    y: m
}), o = this.content.localSpaceToModelSpace({

x: g,
y: m
}), t = new d.Vector3(i.x, i.y, this.content.z + this.content.ZSize), a = new d.Line3(new d.Vector3(o.x, o.y, 0), new d.Vector3(i.x, i.y, 0)), !(c = this.getCollisionPointToStructure(a))) break;
l = (l = [{

        x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
        y: m
    }, {

    x: -g,
    y: m
}, {

x: -g,
y: -m
}, {

x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -m
}]).map((function(e) {

return h.content.localSpaceToModelSpace(e)
})), r = this._getCollisionContents(l), (u = this._getClosestCollisionLine(r, a))  &&  u.param1 < c.param1  &&  (c = u), f.collisionType = c.type, f.line = c.line, f.param2 = c.param2, f.content = c.content, n = new d.Vector3(c.intersect.x, c.intersect.y, t.z);
break;
case HSApp.View.T3d.LinearDimensionType.right:
if (i = this.content.localSpaceToModelSpace({

    x: -g,
    y: m
}), o = this.content.localSpaceToModelSpace({

x: g,
y: m
}), t = new d.Vector3(o.x, o.y, this.content.z + this.content.ZSize), a = new d.Line3(new d.Vector3(i.x, i.y, 0), new d.Vector3(o.x, o.y, 0)), !(c = this.getCollisionPointToStructure(a))) break;
l = (l = [{

        x: g,
        y: m
    }, {

    x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
    y: m
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -m
}, {

x: g,
y: -m
}]).map((function(e) {

return h.content.localSpaceToModelSpace(e)
})), r = this._getCollisionContents(l), (u = this._getClosestCollisionLine(r, a))  &&  u.param1 < c.param1  &&  (c = u), f.collisionType = c.type, f.line = c.line, f.param2 = c.param2, f.content = c.content, n = new d.Vector3(c.intersect.x, c.intersect.y, t.z)
}
var v = p.HSCore.Util.Layer.getEntityBaseHeight(this.content);
return t  &&  n  &&  (t.z  +=  v, n.z  +=  v, f.start = t, f.end = n), f
}
}])
}(u.default);
var g = function(e) {

    function t() {

        return (0, a.default)(this, t),
        h(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "_getRoomHeight",
        value: function() {

            return this.content.host.height3d
        }
}])
}(u.ContentDimensionController)
}
