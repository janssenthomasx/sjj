/**
 * Module: module_420833
 * Original ID: 420833
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t))._group = e,
        n
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onCommit",
        value: function() {

            this._group.flipAll()
        }
}, {

key: "onUndo",
value: function() {

    this._group.flipAll()
}
}, {

key: "onRedo",
value: function() {

    this._group.flipAll()
}
}, {

key: "getDescription",
value: function() {

    return "组合模型翻转"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Request)
}
