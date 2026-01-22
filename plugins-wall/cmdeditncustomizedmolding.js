/**
 * Module: CmdEditNCustomizedMolding
 * Original ID: 485997
 * Exports: CmdEditNCustomizedMolding
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdEditNCustomizedMolding = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(518193);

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
t.CmdEditNCustomizedMolding = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t))._molding = e,
        n._requestType = void 0,
        n._request = void 0,
        n._requestType = HSFPConstants.RequestType.EditNCustomizedMolding,
        n._request = void 0,
        n._molding = Array.isArray(e) ? e : [e],
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_commitRequest",
        value: function() {

            this._request  &&  this.context.transManager.commit(this._request)
        }
}, {

key: "onComplete",
value: function() {

    this._commitRequest(), g(t, "onComplete", this, 3)([])
}
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager;
    this._request = e.createRequest(this._requestType, [this._molding])
}
}, {

key: "onReceive",
value: function(e, n) {

    var i;
    return null   == =  (i = this._request)  ||  void 0   == =  i  ||  i.receive(e, n), !!g(t, "onReceive", this, 3)([e, n])
}
}])
}(u.HSApp.Cmd.Command)
}
