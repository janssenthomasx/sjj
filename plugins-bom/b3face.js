/**
 * Module: B3Face
 * Original ID: 210522
 * Exports: B3Face
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3Face = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(44e4),
u = a(648125),
d = a(263151);

function p(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.B3Face = function(e) {

    function t(e) {

        return (0, r.default)(this, t),
        p(this, t, [e])
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t, a = (0, d.turnEntityToBom3Entity)(e),
            n = e.instance.getParameterValue("area"),
            r = {
            },
        o = e.instance.getParameterValue("2D");
        if (o.paveId) {

            var i = this.context.dbApi.getEntity(o.paveId);
            i ? r = (t = i.instance.getParameterValue("faceGroupId")  ||  void 0) ? void 0 : new u.B3Pave(this.context).buildBom3Data(i) : console.error("pave 丢失： ", o, o.paveId)
        } else {

        var l = o.material;
        if (l) {

            var c = {

                area: n.validArea,
                regionMaterialSeekID: "".concat(e.getInstanceId(), ", ").concat(l.seekId),
                size: l.size
            };
        r.material = {

            category: o.material,
            materialInfo: c
        }
}
}
return {

    entity: a,
    area: n,
    "2D": r,
    "3D": {

        openings: e.getParameterValue("openings")
    },
faceGroupId: t
}
}
}])
}(s.B3Entity)
}
