/**
 * Module: module_254406
 * Original ID: 254406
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

function p(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._content = e,
        a._lightSlotId = n,
        a._requestType = HSFPConstants.RequestType.EditNCustomizedModelLightSlot,
        a._request = void 0,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_commitRequest",
        value: function() {

            this._request  &&  this.context.transManager.commit(this._request)
        }
}, {

key: "onComplete",
value: function() {

    this._commitRequest(), p(t, "onComplete", this, 3)([])
}
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager;
    this._request = e.createRequest(this._requestType, [this._content, this._lightSlotId])
}
}, {

key: "onReceive",
value: function(e, n) {

    var a;
    switch (e) {

        case "ceilingchanging":
        case "ceilingchangeend":
        null   == =  (a = this._request)  ||  void 0   == =  a  ||  a.receive(e, n)
    }
return !!p(t, "onReceive", this, 3)([e, n])
}
}])
}(HSApp.Cmd.Command)
}
