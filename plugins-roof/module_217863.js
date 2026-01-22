/**
 * Module: module_217863
 * Original ID: 217863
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
u = a(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = c(this, t)).entities = Array.isArray(e) ? e : [e],
        n.transMgr = HSApp.App.getApp().transManager,
        n.session = n.transMgr.startSession(),
        n.requests = [],
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            this.entities.forEach((function(t) {

                var n = e.transMgr.createRequest(HSFPConstants.RequestType.ChangeMoldingSize, [t, "height"]);
                e.requests.push(n)
            }))
    }
}, {

key: "onReceive",
value: function(e, n) {

    var a, r, o, i, u;
    return "changeHeight"  ! ==   e ? (a = t, r = "onReceive", o = this, i = 3, u = (0, l.default)((0, s.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof u ? function(e) {

        return u.apply(o, e)
    } : u)([e, n]) : (this.requests.forEach((function(e) {

    e.receive("change", n)
})), !0)
}
}, {

key: "onComplete",
value: function(e) {

    var t, n = this;
    this.requests.forEach((function(e) {

        n.transMgr.commit(e)
    })), this.requests = [], null   == =  (t = this.session)  ||  void 0   == =  t  ||  t.commit()
}
}, {

key: "getDescription",
value: function() {

    return "改变线条高"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command)
}
