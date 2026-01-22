/**
 * Module: module_605307
 * Original ID: 605307
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function d(e, t, n) {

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

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t))._content = e,
        n._requestType = HSFPConstants.RequestType.NEditParametricCeiling,
        n._request = void 0,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_commitRequest",
        value: function() {

            this.context.transManager.commit(this._request)
        }
}, {

key: "onExecute",
value: function() {
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, d = this.context.transManager;
    switch (e) {

        case "ceilingchangebegin":
        break;
        case "ceilingchanging":
        return !0;
        case "ceilingchangeend":
        case "ceilingReset":
        case "rotationchangeend":
        case "ceilingResetIncludeRotate":
        return this._request = d.createRequest(this._requestType, [this._content, e, n]), this._commitRequest(), !0
    }
return !!(a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(i, e)
} : c)([e, n])
}
}])
}(HSApp.Cmd.Command)
}
