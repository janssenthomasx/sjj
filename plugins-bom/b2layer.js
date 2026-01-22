/**
 * Module: B2Layer
 * Original ID: 308268
 * Exports: B2Layer
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B2Layer = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(778093);

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.B2Layer = function(e) {

    function t() {

        return (0, r.default)(this, t),
        u(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom2Data",
        value: function() {

            var e = this;
            return this.context.layers.map((function(t) {

                return e.buildLayerBomData(t)
            }))
    }
}, {

key: "buildLayerBomData",
value: function(e) {

    return {

        ID: e.getInstanceId(),
        displayName: e.getParameterValue("displayName"),
        index: e.getParameterValue("index")
    }
}
}])
}(s.B2Processor)
}
