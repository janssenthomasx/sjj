/**
 * Module: module_796914
 * Original ID: 796914
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
u = a(n(690294)),
p = n(635589),
d = n(518193);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function m(e, t, n, a) {

    var o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e) {

        var n,
        a = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
        return (0, i.default)(this, t),
        (n = g(this, t))._content = void 0,
        n._contentHost = void 0,
        n._autoBuild = void 0,
        n._dirtyFloors = void 0,
        n._content = e,
        n._contentHost = n._content  &&  n._content.getHost(),
        n._autoBuild = a,
        n._dirtyFloors = new Set,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_validate",
        value: function() {

            var e = this;
            if (this._content instanceof p.HSCore.Model.Opening  ||  this._content instanceof p.HSCore.Model.ParametricOpening) {

                var t = d.HSApp.Util.Layer.calcOverlapObject(this._content),
                n = d.HSApp.Util.Layer.findRemovedLinkedObject(t, this._content.id),
                a = d.HSApp.Util.Layer.patchOverlapObejct(new Map([].concat((0, o.default)(t), (0, o.default)(n)))),
                i = a.update,
                r = a.recover;
                i.forEach((function(t) {

                    t.id  ! ==   e._content.id  &&  (t instanceof p.HSCore.Model.Opening  ||  t instanceof p.HSCore.Model.ParametricOpening)  &&  t.signalValidityChanged.dispatch(!0)
                })), r.forEach((function(t) {

                t.id  ! ==   e._content.id  &&  (t instanceof p.HSCore.Model.Opening  ||  t instanceof p.HSCore.Model.ParametricOpening)  &&  t.signalValidityChanged.dispatch(!1)
            }))
    }
}
}, {

key: "onCommit",
value: function() {

    var e = this;
    this._validate();
    var n = p.HSCore.Util.Layer.getEntityLayer(this._content),
    a = [n],
    o = function(t) {

        t  &&  p.HSCore.Util.Opening.isOpeningPartialInLayer(e._content, t)  &&  (a.push(t), o(t.next))
    };
if (o(n.next), this._content instanceof p.HSCore.Model.Opening  &&  this._content.getRefreshFloors(Array.from(this._dirtyFloors)).forEach((function(t) {

    return e._dirtyFloors.add(t)
})), (this._content instanceof p.HSCore.Model.Opening  ||  this._content instanceof p.HSCore.Model.ParametricOpening)  &&  p.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(a), n instanceof p.HSCore.Model.Layer  &&  (n.removeChild(this._content), this._autoBuild  &&  a.forEach((function(t) {

return t.holeBuilder.buildHole(e._content.id)
}))), (this._content instanceof p.HSCore.Model.Opening  ||  this._content instanceof p.HSCore.Model.ParametricOpening)  &&  p.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), this._dirtyFloors.forEach((function(e) {

return e.dirtyGeometry()
})), this._content.getHost() instanceof p.HSCore.Model.NCustomizedParametricRoof) {

var i = this._content.getHost();
i.dirtyClipGeometry(), i.dirtyFaceMaterials()
}
m(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    if (m(t, "onUndo", this, 3)([]), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    })), this._content.getHost() instanceof p.HSCore.Model.NCustomizedParametricRoof) {

    var e = this._content.getHost();
    e.dirtyClipGeometry(), e.dirtyFaceMaterials()
}
}
}, {

key: "onRedo",
value: function() {

    if (m(t, "onRedo", this, 3)([]), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    })), this._content.getHost() instanceof p.HSCore.Model.NCustomizedParametricRoof) {

    var e = this._content.getHost();
    e.dirtyClipGeometry(), e.dirtyFaceMaterials()
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "删除门框结构"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "updateHoleAffectedFace",
value: function() {

    if (this._content instanceof p.HSCore.Model.Opening  &&  p.HSCore.Util.Content.isSlabOpening(this._content)) {

        var e = this._content.getHost()  ||  this._contentHost;
        e  &&  e.forEachFace((function(e) {

            (e instanceof p.HSCore.Model.Ceiling  ||  e instanceof p.HSCore.Model.Floor)  &&  (e.dirtyGeometry(), p.HSCore.Paint.PaintsUtil.updateFaceMixpaint(e))
        }))
}
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
