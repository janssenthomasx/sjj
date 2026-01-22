/**
 * Module: module_544882
 * Original ID: 544882
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.flattenNames = void 0;
var r = l(n(793818)),
a = l(n(248794)),
o = l(n(434072)),
i = l(n(845049));

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.flattenNames = function e() {

    var t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
    n = [];
    return (0, i.default)(t, (function(t) {

        Array.isArray(t) ? e(t).map((function(e) {

            return n.push(e)
        })) : (0, o.default)(t) ? (0, a.default)(t, (function(e, t) {

        !0   == =  e  &&  n.push(t), n.push(t + "-" + e)
    })) : (0, r.default)(t)  &&  n.push(t)
})),
n
};
t.default = u
}
