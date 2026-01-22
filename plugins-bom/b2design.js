/**
 * Module: B2Design
 * Original ID: 231903
 * Exports: B2Design
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B2Design = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(778093),
u = a(569624);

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
t.B2Design = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom2Data",
        value: function() {

            var e = {
            };
        return (0, u.setObjectParameterValues)(e, this.context.designEntity, {

            designId: "designId",
            designName: "designName",
            designArea: "designArea",
            innerArea: "innerArea",
            bedroom: "bedroom",
            livingroom: "livingroom",
            bathroom: "bathroom",
            versionId: "versionId",
            designStyle: "designStyle"
        }), e
}
}])
}(s.B2Processor)
}
