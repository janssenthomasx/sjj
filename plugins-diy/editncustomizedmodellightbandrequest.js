/**
 * Module: EditNCustomizedModelLightBandRequest
 * Original ID: 273901
 * Exports: EditNCustomizedModelLightBandRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditNCustomizedModelLightBandRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.EditNCustomizedModelLightBandRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t))._content = void 0,
        a._lightBandId = void 0,
        a._content = e,
        a._lightBandId = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            var a, o, i, r, c, d = this.getMoldingEntityById(this._content, this._lightBandId),
            u = _.cloneDeep(d.parameters);
            switch (e) {

                case "flip":
                u.flip = n.flip, this._updateLightBand(d, u);
                break;
                case "profileWidth":
                u.profileWidth = n.profileWidth, this._updateLightBand(d, u);
                break;
                case "sizeReset":
                d.resetSize()
            }
        return (a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
}, {

key: "_updateLightBand",
value: function(e, t) {

    e.parameters = t, e.dirtyGeometry()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getMoldingEntityById",
value: function(e, t) {

    return Object.values(e.children).find((function(e) {

        return e.lightBandId   == =  t
    }))
}
}, {

key: "getDescription",
value: function() {

    return "编辑灯带属性"
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
