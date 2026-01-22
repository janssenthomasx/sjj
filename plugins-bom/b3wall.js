/**
 * Module: B3Wall
 * Original ID: 919995
 * Exports: B3Wall
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3Wall = void 0;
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
t.B3Wall = function(e) {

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

            location: "location",
            wallType: "wallType",
            thickness: "thickness",
            height: "height",
            innerLength: "innerLength",
            bBearing: "bBearing",
            arc: "arc",
            bFullHeight: "bFullHeight",
            isInnerWall: "isInnerWall",
            sectionArea: "sectionArea"
        }), t.arc  ||  (t.arc = {
    }), t
}
}])
}(s.B3Entity)
}
