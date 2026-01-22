/**
 * Module: TransformCustomizedPMRequest
 * Original ID: 561118
 * Exports: TransformCustomizedPMRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TransformCustomizedPMRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(713688)),
u = a(n(690294)),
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

function h(e, t, n, a) {

    var o = (0, d.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.TransformCustomizedPMRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = g(this, t))._rootEntity = void 0,
        a._matrix4 = void 0,
        a._beforeDoc = void 0,
        a._afterDoc = void 0,
        a._rootEntity = e,
        a._matrix4 = n,
        a._beforeDoc = a._rootEntity.webCADDocument,
        a
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            h(t, "onCommit", this, 3)([]);
            var n = this._rootEntity.getAllChildren().map((function(t) {

                var n = (new HSMath.Matrix4).fromArray(t.getTransformMatrix().toArray());
                return {

                    id: t.instanceId,
                    matrix: e._matrix4.multiplied(n)
                }
        }));
    if (DiySdk.DmDiyApi.transformInstances(this._rootEntity.modelingDocId, n)) {

        var a = DiySdk.DmDiyApi.getFirstLevelInstanceMetaData(this._rootEntity.modelingDocId, .001);
        this._rootEntity.getChildrenByClass(p.HSCore.Model.CustomizedPMInstanceModel).forEach((function(e) {

            var t = a.findIndex((function(t) {

                return t.instanceId   == =  e.instanceId
            }));
        t > -1  &&  (e.updateByData(a[t]), e.dirtyGeometry(void 0))
    })), this._rootEntity.webCADDocument = DiySdk.DmDiyApi.dumpDocument(this._rootEntity.modelingDocId)
}
this._afterDoc = this._rootEntity.webCADDocument
}
}, {

key: "onUndo",
value: (s = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return h(t, "onUndo", this, 3)([]), e.next = 1, this._rootEntity.openDiyDocument();
            case 1:
            this._beforeDoc  ! ==   this._rootEntity.webCADDocument  &&  n.g.DEBUG;
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return s.apply(this, arguments)
})
}, {

key: "onRedo",
value: (a = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return h(t, "onRedo", this, 3)([]), e.next = 1, this._rootEntity.openDiyDocument();
            case 1:
            this._afterDoc  ! ==   this._rootEntity.webCADDocument  &&  n.g.DEBUG;
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}]);
var a,
s
}(p.HSCore.Transaction.Common.StateRequest)
}
