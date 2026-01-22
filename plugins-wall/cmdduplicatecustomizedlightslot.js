/**
 * Module: CmdDuplicateCustomizedLightSlot
 * Original ID: 968805
 * Exports: CmdDuplicateCustomizedLightSlot
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDuplicateCustomizedLightSlot = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(511541);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CmdDuplicateCustomizedLightSlot = function(e) {

    function t(e, n) {

        var i,
        o;
        (0, a.default)(this, t),
        e instanceof u.HSCore.Model.CustomizedModelLightSlot ? o = e.getParameters().parameters : e instanceof u.HSCore.Model.NCustomizedModelLightSlot  &&  (o = e.parameters),
        delete o.flip,
        (i = p(this, t, [n, o, e])).entity = void 0,
        i.originalMaterialMap = void 0,
        i.entity = e;
        var r = i.entity.getUniqueParent();
        return i.originalMaterialMap = i._getMaterialMap(r),
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            var i = h(t, "onReceive", this, 3)([e, n]);
            return !(!i  ||  "click"  ! ==   e  ||  0  ! ==   n.event.button  ||  !this.lastAddLightSlotEntity)  &&  (this._updateMaterial(), i)
        }
}, {

key: "complete",
value: function(e) {

    h(t, "complete", this, 3)([e])
}
}, {

key: "_updateMaterial",
value: function() {

    var e = this,
    t = this._getMaterialMap(this._lastHoveredEntity),
    n = void 0,
    i = [];
    t.forEach((function(t, a, o) {

        var r = a.split(":");
        if (r.length > 1  &&  a.includes(e.lastAddLightSlotEntity.lightSlotId)) {

            var l = !1;
            e.originalMaterialMap.forEach((function(t, i) {

                var s = i.split(":");
                s.length > 1  &&  i.includes(e.entity.lightSlotId)  &&  (n  ||  (n = t), r[1]   == =  s[1]  &&  (o.set(a, t), l = !0))
            })), l  ||  i.push(a)
    }
})), i.length > 0  &&  n  &&  i.forEach((function(e) {

t.set(e, n)
})), this._lastHoveredEntity.setMaterialData(t, {
})
}
}, {

key: "_getMaterialMap",
value: function(e) {

    return e ? e.getMaterialData() : new Map
}
}])
}(d.CmdAddCustomizedLightSlot)
}
