/**
 * Module: module_256848
 * Original ID: 256848
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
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

function g(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t))._lightSlot = void 0,
        a._parameters = void 0,
        a._lightSlot = a.getLightSlotEntityById(e, n),
        a._parameters = a._lightSlot.parameters,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            switch (e) {

                case "ceilingchanging":
                case "ceilingchangeend":
                this.changeProfileData(n)
            }
        return g(t, "onReceive", this, 3)([e, n])
    }
}, {

key: "changeProfileData",
value: function(e) {

    var t;
    if (this._parameters  &&  e) {

        var n = _.cloneDeep(this._parameters);
        Object.assign(n, e), this._lightSlot.parameters = n, this._lightSlot.dirtyGeometry(), null   == =  (t = this._lightSlot.getUniqueParent())  ||  void 0   == =  t  ||  t.dirtyGeometry(), this._lightSlot.refreshFaceMaterial()
    }
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]), this._lightSlot.refreshFaceMaterial()
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this._lightSlot.refreshFaceMaterial()
}
}, {

key: "getLightSlotEntityById",
value: function(e, t) {

    return Object.values(e.children).find((function(e) {

        return e.lightSlotId   == =  t
    }))
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
