/**
 * Module: CustomizationEntityFactory
 * Original ID: 889726
 * Exports: CustomizationEntityFactory
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizationEntityFactory = void 0;
var r = n(a(684190)),
o = n(a(999944));
(t.CustomizationEntityFactory = function() {

    function e() {

        (0, r.default)(this, e)
    }
return (0, o.default)(e, null, [{

        key: "registerEntityCreator",
        value: function(t, a) {

            e._classMap.has(t)  &&  console.warn("duplicate register"), e._classMap.set(t, a)
        }
}, {

key: "createEntity",
value: function(t, a) {

    var n = e._classMap.get(t);
    if (n) return (new n).accept(a)
}
}])
}())._classMap = new Map
}
