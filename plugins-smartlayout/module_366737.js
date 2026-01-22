/**
 * Module: module_366737
 * Original ID: 366737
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

            displayAreaType: e.displayAreaType
        },
    o.restoredData = {

        displayAreaType: e.displayAreaType
    },
o.fp = e,
o.displayAreaType = n,
o
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_saveToData",
        value: function(e) {

            e.displayAreaType = this.fp.displayAreaType
        }
}, {

key: "_restoreFromData",
value: function(e) {

    this._setAreaType(e.displayAreaType), this._saveToData(e)
}
}, {

key: "onCommit",
value: function() {

    this._setAreaType(this.displayAreaType), this._saveToData(this.savedData)
}
}, {

key: "_setAreaType",
value: function(e) {

    this.fp.displayAreaType = e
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

    var e = "外框";
    return this.displayAreaType   == =  HSCore.Model.FloorplanDisplayAreaEnum.Inside ? e = "套内" : this.displayAreaType   == =  HSCore.Model.FloorplanDisplayAreaEnum.Used  &&  (e = "使用"), "切换面积展示类型为".concat(e, "面积")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSCore.Transaction.Request)
}
