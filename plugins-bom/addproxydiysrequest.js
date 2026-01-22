/**
 * Module: AddProxyDiysRequest
 * Original ID: 78618
 * Exports: AddProxyDiysRequest
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddProxyDiysRequest = void 0;
var r = n(a(796219)),
o = n(a(751224)),
i = n(a(684190)),
l = n(a(999944)),
c = n(a(126007)),
s = n(a(474653)),
u = n(a(713688)),
d = n(a(690294)),
p = a(635589);

function f(e, t, a) {

    return t = (0, s.default)(t),
    (0, c.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, s.default)(e).constructor) : t.apply(e, a))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function g(e, t, a, n) {

    var r = (0, u.default)((0, s.default)(1 & n ? e.prototype : e), t, a);
    return 2 & n  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(a, e)
    } : r
}
t.AddProxyDiysRequest = function(e) {

    function t(e) {

        var a;
        return (0, i.default)(this, t),
        (a = f(this, t)).rootModel = void 0,
        a.customDuplicateDatas = void 0,
        a.docBefore = void 0,
        a.docAfter = void 0,
        a.customDuplicateDatas = e,
        a
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this.createContent();
            return g(t, "onCommit", this, 3)([]), e
        }
}, {

key: "createContent",
value: function() {

    var e, t = this,
    a = p.HSCore.Doc.getDocManager().activeDocument.scene.getCustomizedPms();
    this.rootModel = a.length ? a[0] : void 0, this.rootModel  &&  (this.docBefore = this.rootModel.webCADDocument);
    var n = [];
    return this.customDuplicateDatas.forEach((function(e) {

        var a = p.HSCore.Model.EntityProxyFactory.getProxyObject(e.proxyId);
        if (a) {

            var r = a.loadFromDuplicateData(e);
            t.rootModel = null  ==  r ? void 0 : r.getUniqueParent(), n.push(r)
        }
})), this.docAfter = null   == =  (e = this.rootModel)  ||  void 0   == =  e ? void 0 : e.webCADDocument, n
}
}, {

key: "onUndo",
value: (n = (0, o.default)(r.default.mark((function e() {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!this.rootModel) {

                e.next = 3;
                break
            }
        if (!this.docBefore) {

            e.next = 2;
            break
        }
    return this.rootModel.webCADDocument = this.docBefore, e.next = 1, this.rootModel.openDiyDocument(!1);
    case 1:
    e.next = 3;
    break;
    case 2:
    DiySdk.DmDiyApi.closeDocument(this.rootModel.modelingDocId);
    case 3:
    g(t, "onUndo", this, 3)([]);
    case 4:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "onRedo",
value: (a = (0, o.default)(r.default.mark((function e() {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (g(t, "onRedo", this, 3)([]), !this.rootModel) {

                e.next = 1;
                break
            }
        return this.rootModel.webCADDocument = this.docAfter, e.next = 1, this.rootModel.openDiyDocument(!1);
        case 1:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}]);
var a,
n
}(p.HSCore.Transaction.Common.StateRequest)
}
