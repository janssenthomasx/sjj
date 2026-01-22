/**
 * Module: CmdDrawPolygons
 * Original ID: 3042
 * Exports: CmdDrawPolygons
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDrawPolygons = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(518193),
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
}(n(815362)),
f = n(282368);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.CmdDrawPolygons = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).sketch2dBuilder = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_create2DGizmo",
        value: function(e) {

            return new f.DrawLine(e.context, e.displayLayers.temp, this, !1)
        }
}, {

key: "onReceive",
value: function(e, n) {

    return "keydown"   == =  e  &&  n.keyCode   == =  d.HSApp.Util.Keyboard.KeyCodes.ESC ? (this.gizmo  &&  this.gizmo.onESC(n), !0) : (a = t, r = "onReceive", o = this, i = 3, s = (0, u.default)((0, l.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

        return s.apply(o, e)
    } : s)([e, n]);
var a, r, o, i, s
}
}, {

key: "_createRequest",
value: function(e) {

    this.sketch2dBuilder.clear(), this.sketch2dBuilder.updateSketch2d(this.sketch2dBuilder.getSketch());
    var t = this.context.transManager,
    n = [];
    return e.forEach((function(e) {

        e.length < 3  ||  new p.Vector2(e[0]).equals(e[e.length - 1])  &&  n.push(new p.Loop(e))
    })), t.createRequest(HSFPConstants.RequestType.RoofsDrawing.DrawPolygon, [this.sketch2dBuilder, n])
}
}, {

key: "showToast",
value: function(e) {

    var t = [];
    e.forEach((function(e) {

        e.length < 3  ||  new p.Vector2(e[0]).equals(e[e.length - 1])  &&  t.push(new p.Loop(e))
    }));
var n = t.some((function(e) {

    return !e.isValid()  &&  e.isClosed()
})),
a = t.length  ! ==   e.length  ||  !t.every((function(e) {

    return e.isClosed()
}));
if (n  ||  a) {

    var r = n ? ResourceManager.getString("plugin_roofdrawing_intersect_notvalid") : ResourceManager.getString("plugin_slabedit_drawexlines_end");
    LiveHint.show(r, 5e3, void 0, {

        status: LiveHint.statusEnum.canops
    })
}
}
}, {

key: "getDescription",
value: function() {

    return "画直线屋顶"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.RoofsDrawing
}
}])
}(d.HSApp.ExtraordinarySketch2d.Cmd.CmdDrawExLines)
}
