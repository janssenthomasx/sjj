/**
 * Module: CopyCustomizedPMInstanceRequest
 * Original ID: 913088
 * Exports: CopyCustomizedPMInstanceRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CopyCustomizedPMInstanceRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(690294)),
u = n(635589);

function p(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.CopyCustomizedPMInstanceRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = p(this, t))._entities = void 0,
        a._moveVec = void 0,
        a._rootModel = void 0,
        a._webcadDocBefore = void 0,
        a._webcadDocAfter = void 0,
        a._entities = e,
        a._moveVec = n,
        a._rootModel = e.length ? e[0].getUniqueParent() : void 0,
        a._webcadDocBefore = a._rootModel.webCADDocument,
        a._webcadDocAfter = "",
        a
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            HSApp.Util.CustomizedPMModel.copyCustomizedPMInstance(this._entities, this._moveVec).then((function(t) {

                e._newEntities = t, e._webcadDocAfter = e._rootModel.webCADDocument
            }))
    }
}, {

key: "onUndo",
value: (a = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return this._rootModel.webCADDocument = this._webcadDocBefore, e.next = 1, this._rootModel.openDiyDocument(!1);
            case 1:
            this._newEntities.forEach((function(e) {

                return HSApp.Util.CustomizedPMModel.removeCustomizedPMInstance(e)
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

    var t = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return this._rootModel.webCADDocument = this._webcadDocAfter, e.next = 1, this._rootModel.openDiyDocument(!1);
            case 1:
            this._newEntities.forEach((function(e) {

                return HSApp.Util.CustomizedPMModel.addCustomizedPMInstance({

                    insModel: e,
                    rootModel: t._rootModel
                })
        }));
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
}(u.HSCore.Transaction.Request)
}
