/**
 * Module: module_527730
 * Original ID: 527730
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    for (var t = Object.keys(e), n = {
    }, r = 0; r < t.length; r++) {

    var i = t[r];
    0,
    "function"  ==  typeof e[i]  &&  (n[i] = e[i])
}
var l,
u = Object.keys(n);
0;
try {

    ! function(e) {

        Object.keys(e).forEach((function(t) {

            var n = e[t];
            if (void 0   == =  n(void 0, {

                type: a.ActionTypes.INIT
            })) throw new Error('Reducer "' + t + '" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined.');
        if (void 0   == =  n(void 0, {

            type: "@@redux/PROBE_UNKNOWN_ACTION_" + Math.random().toString(36).substring(7).split("").join(".")
        })) throw new Error('Reducer "' + t + "\" returned undefined when probed with a random type. Don't try to handle " + a.ActionTypes.INIT + ' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined.')
}))
}(n)
} catch (e) {

l = e
}
return function() {

    var e = arguments.length  <=  0  ||  void 0   == =  arguments[0] ? {
    } : arguments[0],
t = arguments[1];
if (l) throw l;
for (var r = !1, a = {
}, i = 0; i < u.length; i++) {

var c = u[i],
s = n[c],
f = e[c],
d = s(f, t);
if (void 0   == =  d) {

    var p = o(c, t);
    throw new Error(p)
}
a[c] = d,
r = r  ||  d  ! ==   f
}
return r ? a : e
}
};
var a = n(909891);
r(n(269657)),
r(n(850016));

function o(e, t) {

    var n = t  &&  t.type;
    return "Given action " + (n  &&  '"' + n.toString() + '"'  ||  "an action") + ', reducer "' + e + '" returned undefined. To ignore an action, you must explicitly return the previous state.'
}
}
