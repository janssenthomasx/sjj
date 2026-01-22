/**
 * Module: DeleteLayerRequest
 * Original ID: 887287
 * Exports: DeleteLayerRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteLayerRequest = void 0;
var r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = n(635589),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(475537));

function f(e, t, n) {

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
t.DeleteLayerRequest = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = f(this, t))._layer = e,
        n.proxyUndoRedoObjs = new Set,
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            var e = this,
            t = HSApp.App.getApp().floorplan.scene,
            n = this._layer,
            i = t.rootLayer,
            a = t.lastLayer,
            r = n.prev,
            o = n.next,
            s = d.HSCore.Util.Layer.getLayerIndex(n);
            if (n  ! ==   i) {

                n.forEachContent((function(t) {

                    var n = t.getProxyObject();
                    if (n) {

                        var i = n.prepareUndoData(t);
                        if (i) return e.proxyUndoRedoObjs.add(i), n.removeFromFloorplan(t), void i.prepareRedo()
                    }
            })), r  &&  p.cleanLayerCeiling(r), r  &&  (r.next = o), t.activeLayer = t.rootLayer, a   == =  n  &&  (t.ceilingLayer.floorSlabs = n.floorSlabs), n.floorSlabs = {
        }, t.removeLayer(n);
    for (r  &&  r.roomBuilder.build({

        slabOption: {

            cleanBuildUp: !0
        }
}), o  &&  o.roomBuilder.build(), a   == =  n  &&  t.ceilingLayer.dirtyPosition(); s > 0  &&  o;) o.dirtyPosition(), o = o.next;
for (; s < 0  &&  r;) r.dirtyPosition(), r = r.prev
} else console.warn("一楼不能删除!!")
}
}, {

key: "onCommit",
value: function() {

    var e, n, i, a, r;
    this.doRequest(), (e = t, n = "onCommit", i = this, a = 3, r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
