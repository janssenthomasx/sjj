/**
 * Module: ResetCurtainRequest
 * Original ID: 646874
 * Exports: ShowHideCurtainComponentRequest, ResetCurtainRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ShowHideCurtainComponentRequest = t.ResetCurtainRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.ResetCurtainRequest = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t))._curtain = e,
        n._oldMaterialByComponent = new Map,
        n._oldDisabledComponent = [],
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._curtain,
            t = this._oldMaterialByComponent;
            this._oldDisabledComponent = this._EnableAllComponents(e), Object.keys(HSCore.Model.CurtainComponentEnum).map((function(e) {

                return HSCore.Model.CurtainComponentEnum[e]
            })).filter((function(t) {

            return !!e.isComponentAvailable(t)  &&  (t  ! ==   HSCore.Model.CurtainComponentEnum.RailTips  &&  !!e.getMaterial(t))
        })).forEach((function(n) {

        t.set(n, e.getMaterial(n)), e.setMaterial(n, void 0)
    }))
}
}, {

key: "onUndo",
value: function() {

    for (var e = 0; e < this._oldDisabledComponent.length; e++) this._curtain.disableComponent(this._oldDisabledComponent[e]);
    this._oldMaterialByComponent.forEach((function(e, t) {

        this._curtain.setMaterial(t, e)
    }), this)
}
}, {

key: "onRedo",
value: function() {

    this._oldMaterialByComponent.forEach((function(e, t) {

        this._curtain.setMaterial(t, void 0)
    }), this), this._EnableAllComponents(this._curtain)
}
}, {

key: "_EnableAllComponents",
value: function(e) {

    for (var t = e.getDisabledComponents(), n = 0; n < t.length; n++) e.enableComponent(t[n]);
    return t
}
}])
}(HSCore.Transaction.Request),
t.ShowHideCurtainComponentRequest = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = c(this, t))._curtain = e,
        i._component = n,
        i._isHide = a,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._ShowHideComponent(this._component, this._isHide)
        }
}, {

key: "onUndo",
value: function() {

    this._ShowHideComponent(this._component, !this._isHide)
}
}, {

key: "onRedo",
value: function() {

    this._ShowHideComponent(this._component, this._isHide)
}
}, {

key: "_ShowHideComponent",
value: function(e, t) {

    t ? this._curtain.disableComponent(e) : this._curtain.enableComponent(e)
}
}])
}(HSCore.Transaction.Request)
}
