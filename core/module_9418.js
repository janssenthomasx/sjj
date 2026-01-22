/**
 * Module: module_9418
 * Original ID: 9418
 */

(e, t, o) => {

    var i = o(63855),
    n = o(88318),
    r = o(97303),
    a = o(18347),
    s = o(86812).get,
    l = RegExp.prototype,
    c = TypeError;
    i  &&  n  &&  a(l, "dotAll", {

        configurable: !0,
        get: function () {

            if (this  ! ==   l) {

                if ("RegExp"   == =  r(this)) return !!s(this).dotAll;
                throw c("Incompatible receiver, RegExp required")
            }
    }
})
}
