/**
 * Module: Factory
 * Original ID: 129746
 * Exports: Factory
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Factory = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(516926),
c = n(762374),
d = n(532893),
p = n(351476),
f = n(933764),
h = n(350361);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.Factory = function(e) {

    function t(e) {

        return (0, a.default)(this, t),
        g(this, t, [e])
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "createSelectionGizmo",
        value: function(e) {

            var t = [],
            n = HSApp.App.getApp().getActive2DView(),
            i = n.context,
            a = n.displayLayers.temp,
            r = void 0;
            if (1   == =  e.length  &&  (r = e[0].entity), r) {

                if (r instanceof HSCore.Model.Edge  &&  r.isSplitEdge) {

                    var o = new d.SplitEdgeDimension(i, a, r);
                    t.push(o)
                }
            if (HSCore.Util.Slab.isSlabProfileCoEdge(r)) {

                var s = new p.RepositionProfileEdge(i, a, r);
                t.push(s)
            }
        if (r instanceof HSCore.Model.Vertex  &&  HSCore.Util.Slab.isSlabProfileVertex(r)) {

            var l = new h.RepositionProfilePoint(i, a, r);
            t.push(l)
        }
}
return t
}
}, {

key: "createEntityGizmo",
value: function(e) {

    var t = [],
    n = HSApp.App.getApp().getActive2DView(),
    i = n.context;
    if (e instanceof HSCore.Model.Layer) {

        var a = n.displayLayers.temp;
        t.push(new c.WallDimension(i, a, e))
    }
if (e instanceof HSCore.Model.Floor) {

    a = n.displayLayers.temp;
    t.push(new u.FloorDimension(i, a, e))
}
if (e instanceof HSCore.Model.CoEdge  &&  HSCore.Util.Slab.isSlabProfileCoEdge(e)) {

    var r = n.displayLayers.temp,
    o = new f.ProfileEdgeDimension(i, r, e);
    t.push(o)
}
return t
}
}])
}(HSApp.View.Base.GizmoFactory)
}
