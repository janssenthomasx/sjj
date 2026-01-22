/**
 * Module: module_44292
 * Original ID: 44292
 */

function (e, t, o) {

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
t.initMetaManager = void 0;
const r = o(67171);
n(o(67171), t),
t.initMetaManager = function () {

    r.RegisterManager.registerHSConstants(HSConstants),
    r.RegisterManager.registerLog(log),
    r.RegisterManager.registerNWTK(NWTK)
}
}
