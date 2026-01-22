/**
 * Module: B3ParametricPocket
 * Original ID: 392459
 * Exports: B3ParametricPocket
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3ParametricPocket = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(44e4),
u = a(263151);

function d(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.B3ParametricPocket = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = {
            };
        return t.entity = (0, u.turnEntityToBom3Entity)(e), (0, u.setObjectParameterValues)(t, e, {

            length: "length",
            thickness: "thickness",
            width: "width",
            side: "side",
            material: "material"
        }, !0), t.material  &&  t.material.category  &&  (t.material.category.attributeId = "attr-Quantity-Calculation-Material"), t
}
}])
}(s.B3Entity)
}
