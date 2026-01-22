/**
 * Module: DeleteCustomizedPMInstanceRequest
 * Original ID: 120824
 * Exports: DeleteCustomizedPMInstanceRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteCustomizedPMInstanceRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(690294));
n(349388);

function u(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
t.DeleteCustomizedPMInstanceRequest = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = u(this, t))._instances = e,
        n._rootModel = e.length ? e[0].getUniqueParent() : void 0,
        n._webcadDocBefore = n._rootModel ? n._rootModel.webCADDocument : void 0,
        n._webcadDocAfter = "",
        n
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onCommit",
        value: function() {

            this._spec = HSApp.Util.CustomizedPMModel.removeCustomizedPMInstance(this._instances), this._webcadDocAfter = this._rootModel.webCADDocument
        }
}, {

key: "onUndo",
value: (a = (0, i.default)(o.default.mark((function e() {

    var t = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return this._rootModel.webCADDocument = this._webcadDocBefore, e.next = 1, this._rootModel.openDiyDocument(!1);
            case 1:
            this._spec.insModels.forEach((function(e) {

                HSApp.Util.CustomizedPMModel.addCustomizedPMInstance({

                    insModel: e,
                    rootModel: t._spec.rootModel
                })
        }));
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "onRedo",
value: (n = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return this._rootModel.webCADDocument = this._webcadDocAfter, e.next = 1, this._rootModel.openDiyDocument(!1);
            case 1:
            HSApp.Util.CustomizedPMModel.removeCustomizedPMInstance(this._instances);
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}]);
var n,
a
}(HSCore.Transaction.Request)
}
