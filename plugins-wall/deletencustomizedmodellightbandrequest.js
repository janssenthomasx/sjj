/**
 * Module: DeleteNCustomizedModelLightBandRequest
 * Original ID: 724402
 * Exports: DeleteNCustomizedModelLightBandRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteNCustomizedModelLightBandRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t, n) {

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

function g(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.DeleteNCustomizedModelLightBandRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t))._lightBand = e,
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            this._lightBand.lightBandId.includes("parametricCeilingAddBand") ? this._lightBand.getUniqueParent().removeParametricSelfLightSlot(this._lightBand.lightBandId) : u.HSCore.Util.Content.removeNCustomizedModelLightBand(this._lightBand)
        }
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    var e;
    g(t, "onRedo", this, 3)([]), null   == =  (e = this._lightBand)  ||  void 0   == =  e  ||  e.setFlagOn(u.HSCore.Model.EntityFlagEnum.removed)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
