/**
 * Module: module_37302
 * Original ID: 37302
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
r = i(n(797560)),
o = i(n(751224)),
s = i(n(684190)),
l = i(n(999944)),
u = i(n(126007)),
c = i(n(474653)),
d = i(n(713688)),
p = i(n(690294));

function f(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? f(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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

function v(e, t, n, i) {

    var a = (0, d.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.default = function(e) {

    function t(e, n) {

        var i;
        return (0, s.default)(this, t),
        (i = g(this, t))._targetInfo = e,
        i._material = n,
        i
    }
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "onCommitAsync",
        value: (n = (0, o.default)(a.default.mark((function e() {

            var n, i, r, o;
            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if ("running"  ! ==   t._status) {

                        e.next = 1;
                        break
                    }
                return e.abrupt("return");
                case 1:
                return t._status = "running", n = this._targetInfo.entity, i = HSApp.App.getApp().selectionManager.getCurrentFilter(), r = HSApp.Util.Content.isCustomModel(n), n = r  &&  "cabinetfilter"  ! ==   (null  ==  i ? void 0 : i.id) ? n.parent : HSCore.Util.Entity.getRootEntity(n), o = n.getProxyObject(), this._transactionData = o.prepareUndoData(n), e.next = 2, o.applyMaterialDataForMesh(h(h({
                }, this._targetInfo), {
            }, {

            entity: n
        }), this._material.materialData);
    case 2:
    return this._transactionData.prepareRedo(), e.next = 3, v(t, "onCommitAsync", this, 3)([]);
    case 3:
    t._status = "";
    case 4:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "onUndo",
value: function() {

    var e;
    null   == =  (e = this._transactionData)  ||  void 0   == =  e  ||  e.undo(), v(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    var e;
    null   == =  (e = this._transactionData)  ||  void 0   == =  e  ||  e.redo(), v(t, "onRedo", this, 3)([])
}
}]);
var n
}(HSCore.Transaction.Common.StateRequest)
}
