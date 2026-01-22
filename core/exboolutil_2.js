/**
 * Module: ExboolUtil
 * Original ID: 33797
 * Exports: ExboolUtil, Collision
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__createBinding  ||  (Object.create ? function (e, t, o, i) {

        void 0   == =  i  &&  (i = o);
        var n = Object.getOwnPropertyDescriptor(t, o);
        n  &&  !("get" in n ? !t.__esModule : n.writable  ||  n.configurable)  ||  (n = {

            enumerable: !0,
            get: function () {

                return t[o]
            }
    }), Object.defineProperty(e, i, n)
} : function (e, t, o, i) {

void 0   == =  i  &&  (i = o), e[i] = t[o]
}),
n = this  &&  this.__exportStar  ||  function (e, t) {

    for (var o in e) "default"   == =  o  ||  Object.prototype.hasOwnProperty.call(t, o)  ||  i(t, e, o)
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ExboolUtil = t.Collision = void 0,
n(o(268), t);
const r = o(79901);
Object.defineProperty(t, "Collision", {

    enumerable: !0,
    get: function () {

        return r.Collision
    }
});
const a = o(35536);
Object.defineProperty(t, "ExboolUtil", {

    enumerable: !0,
    get: function () {

        return a.ExboolUtil
    }
})
}
