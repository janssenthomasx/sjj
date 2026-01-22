/**
 * Module: ImportCustomizedPMInstanceRequest
 * Original ID: 866016
 * Exports: ImportCustomizedPMInstanceRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImportCustomizedPMInstanceRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(690294)),
u = n(349388),
p = n(635589);

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
t.ImportCustomizedPMInstanceRequest = function(e) {

    function t(e, n, a, o, i, l, s, c, d) {

        var u;
        return (0, r.default)(this, t),
        (u = g(this, t))._floorplan = void 0,
        u._importDocStr = void 0,
        u._contentType = void 0,
        u._originPos = void 0,
        u._xLength = void 0,
        u._yLength = void 0,
        u._zLength = void 0,
        u._scale = void 0,
        u._rotation = void 0,
        u.isAyncUpdate = !0,
        u._floorplan = e,
        u._importDocStr = n,
        u._contentType = a,
        u._originPos = o,
        u._xLength = i,
        u._yLength = l,
        u._zLength = s,
        u._scale = c,
        u._rotation = d,
        u
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onCommitAsync",
        value: (s = (0, i.default)(o.default.mark((function e() {

            var t;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (t = this._floorplan.scene.getCustomizedPms(), this._rootModel = t.length ? t[0] : void 0, this._rootModel) {

                        e.next = 1;
                        break
                    }
                return this._rootModel = HSApp.Util.CustomizedPMModel.createCustomizedPMModel({

                    creator: adskUser.uid,
                    unit: "mm",
                    webCADDocument: DiySdk.DmDiyApi.createDocument()
                }), this._rootModel.setFlagOn(p.HSCore.Model.EntityFlagEnum.freezed), this._floorplan.scene.addChild(this._rootModel), e.next = 1, this._rootModel.openDiyDocument(!1);
            case 1:
            return this._webcadDocBefore = this._rootModel.webCADDocument, e.next = 2, u.DIYUtils.importCustomizedPMInstance(this._rootModel, this._importDocStr, this._contentType.getTypeString(), this._originPos, this._xLength, this._yLength, this._zLength, this._scale, this._rotation);
            case 2:
            return this._newEntity = e.sent, this._webcadDocAfter = this._rootModel.webCADDocument, e.abrupt("return", this._newEntity);
            case 3:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return s.apply(this, arguments)
})
}, {

key: "onUndo",
value: (a = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return this._rootModel.webCADDocument = this._webcadDocBefore, e.next = 1, this._rootModel.openDiyDocument(!1);
            case 1:
            this._newEntity  &&  HSApp.Util.CustomizedPMModel.removeCustomizedPMInstance(this._newEntity);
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
            HSApp.Util.CustomizedPMModel.addCustomizedPMInstance({

                insModel: this._newEntity,
                rootModel: this._rootModel
            });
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
a,
s
}(p.HSCore.Transaction.Request)
}
