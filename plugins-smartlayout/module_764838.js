/**
 * Module: module_764838
 * Original ID: 764838
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = c(this, t)).savedData = {

            isWallFreezed: e.isWallFreezed
        },
    o.restoredData = {

        isWallFreezed: e.isWallFreezed
    },
o.fp = e,
o.isFreeze = n,
o
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_saveToData",
        value: function(e) {

            e.isWallFreezed = this.fp.isWallFreezed
        }
}, {

key: "_restoreFromData",
value: function(e) {

    this._setFreezeVal(e.isWallFreezed), this._saveToData(e)
}
}, {

key: "onCommit",
value: function() {

    this._setFreezeVal(this.isFreeze), this._saveToData(this.savedData)
}
}, {

key: "_setFreezeVal",
value: function(e) {

    this.fp.isWallFreezed = e
}
}, {

key: "onUndo",
value: function() {

    this._restoreFromData(this.restoredData)
}
}, {

key: "onRedo",
value: function() {

    this.onCommit()
}
}, {

key: "getDescription",
value: function() {

    return "".concat(this.isFreeze ? "锁定墙体" : "解锁墙体")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSCore.Transaction.Request)
}
