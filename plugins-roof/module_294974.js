/**
 * Module: module_294974
 * Original ID: 294974
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(900079);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function g(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = p(this, t))._parametricopening = void 0,
        n._action = void 0,
        n._value = void 0,
        n._parametricopening = e,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onReceive",
        value: function(e, t) {

            return this._action = e, this._value = t.value, this.doReceive(e, t.value), !0
        }
}, {

key: "doReceive",
value: function(e, t) {

    var n;
    switch (e) {

        case d.IPropertybarEditParametricopeingHoldAction.SplitFaceSwitch:
        this._parametricopening.isSplitFace = t, null   == =  (n = HSApp.App.getApp())  ||  void 0   == =  n  ||  null   == =  (n = n.signalCustomFunctionStart)  ||  void 0   == =  n  ||  n.dispatch({

            key: "house.template.parametricWindow.styleSetting.openingSplit"
        });
    break;
    case d.IPropertybarEditParametricopeingHoldAction.AFaceMaterialSwitch:
    this._parametricopening.aFaceMaterialSwitch = t;
    break;
    case d.IPropertybarEditParametricopeingHoldAction.BFaceMaterialSwitch:
    this._parametricopening.bFaceMaterialSwitch = t
}
}
}, {

key: "onCommit",
value: function() {

    this._parametricopening.build(), g(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]), this._action  &&  (this._value = !this._value, this.doReceive(this._action, this._value)), this._parametricopening.dirtyGeometry(), this._parametricopening.build()
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this._action  &&  (this._value = !this._value, this.doReceive(this._action, this._value)), this._parametricopening.dirtyGeometry(), this._parametricopening.build()
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "getDescription",
value: function() {

    return "参数化洞材质编辑"
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: "contentEdit",
        activeSectionName: "模型操作",
        clicksRatio: {

            id: this._parametricopening.seekId,
            name: this._parametricopening.displayName
        }
}
}
}])
}(c.HSCore.Transaction.Request)
}
