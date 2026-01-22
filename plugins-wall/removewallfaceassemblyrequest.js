/**
 * Module: RemoveWallFaceAssemblyRequest
 * Original ID: 918604
 * Exports: RemoveWallFaceAssemblyRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RemoveWallFaceAssemblyRequest = void 0;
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
t.RemoveWallFaceAssemblyRequest = function(e) {

    function t(e) {

        var n,
        i = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
        return (0, a.default)(this, t),
        (n = d(this, t))._wfassembly = e,
        n._clearBackgroundWall = i,
        n._specs = [],
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            Array.isArray(this._wfassembly) ? this._wfassembly.forEach(this._removeWFA.bind(this)) : this._removeWFA(this._wfassembly), g(t, "onCommit", this, 3)([])
        }
}, {

key: "_removeWFA",
value: function(e) {

    var t = this,
    n = e.backgroundWalls;
    (new u.HSCore.Model.WallFaceAssemblyApi).removeWallFaceAssembly(e), this._clearBackgroundWall  &&  n.forEach((function(e) {

        t._specs.push(u.HSCore.Util.Content.removeCustomizedModel(e))
    }))
}
}, {

key: "onUndo",
value: function() {

    this._specs.forEach((function(e) {

        return u.HSCore.Util.Content.addCustomizedModel(e)
    })), g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    this._specs.forEach((function(e) {

        return u.HSCore.Util.Content.removeCustomizedModel(e.content)
    })), g(t, "onRedo", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
