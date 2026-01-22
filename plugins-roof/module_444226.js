/**
 * Module: module_444226
 * Original ID: 444226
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
l = a(n(690294)),
u = a(n(478186)),
c = a(n(300622)),
d = a(n(501113));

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
t.default = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = p(this, t))._targetInfo = n,
        o._moldingData = a,
        o._strategyName = e,
        o
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._getStrategy();
            if (e) {

                this._undoData = e.getUndoData(this._targetInfo);
                var t = e.apply(this._targetInfo, this._moldingData);
                t  &&  (this._targetInfo.entity = t), this._redoData = e.getRedoData(this._targetInfo)
            }
    }
}, {

key: "_getStrategy",
value: function() {

    var e;
    switch (this._strategyName) {

        case "NCustomizedModelMoldingStrategy":
        e = new c.default;
        break;
        case "CustomizedModelMoldingStrategy":
        e = new u.default;
        break;
        case "CornicesStrategy":
        e = new d.default;
        break;
        default:
        console.warn("can not find molding brush strategy")
    }
return e
}
}, {

key: "onUndo",
value: function() {

    var e = this._getStrategy();
    e  &&  e.undo(this._targetInfo, this._undoData)
}
}, {

key: "onRedo",
value: function() {

    var e = this._getStrategy();
    e  &&  e.redo(this._targetInfo, this._redoData)
}
}])
}(HSCore.Transaction.Request)
}
