/**
 * Module: module_824432
 * Original ID: 824432
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.mergeClasses = void 0;
var r = i(n(248794)),
a = i(n(69548)),
o = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
};

function i(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var l = t.mergeClasses = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
    n = e.default  &&  (0, a.default)(e.default)  ||  {
    };
return t.map((function(t) {

    var a = e[t];
    return a  &&  (0, r.default)(a, (function(e, t) {

        n[t]  ||  (n[t] = {
        }), n[t] = o({
    }, n[t], a[t])
})), t
})),
n
};
t.default = l
}
