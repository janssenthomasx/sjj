/**
 * Module: DeleteRoofRequest
 * Original ID: 656359
 * Exports: DeleteRoofRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteRoofRequest = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589),
p = n(709452);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.DeleteRoofRequest = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t)).roof = void 0,
        n.roof = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this.roof.getUniqueParent(),
            n = [].concat((0, r.default)(this.roof.openings), (0, r.default)(this.roof.parametricOpenings));
            return d.HSCore.Util.Content.removeCustomizedModel(this.roof), n.forEach((function(e) {

                e.setFlagOn(d.HSCore.Model.EntityFlagEnum.removed), e.parent  &&  e.parent.removeChild(e, !0, !0)
            })), e instanceof d.HSCore.Model.Layer  &&  this.roof.parameters.roofType  ! ==   p.ENParamRoofType.Plane  &&  e.roomBuilder.build(), h(t, "onCommit", this, 3)([]), this.roof
    }
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([]), this.roof.dirtyClipGeometry(), this.roof.dirtyFaceMaterials()
}
}, {

key: "getDescription",
value: function() {

    return "删除参数化屋顶"
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
