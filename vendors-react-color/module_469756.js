/**
 * Module: module_469756
 * Original ID: 469756
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useTransitionDuration = t.defaultProps = void 0;
var r = n(304883);
t.defaultProps = {

    className: "",
    percent: 0,
    prefixCls: "rc-progress",
    strokeColor: "#2db7f5",
    strokeLinecap: "round",
    strokeWidth: 1,
    style: {
    },
trailColor: "#D9D9D9",
trailWidth: 1
},
t.useTransitionDuration = function(e) {

    var t = e.map((function() {

        return (0, r.useRef)()
    })),
n = (0, r.useRef)(null);
return (0, r.useEffect)((function() {

    var e = Date.now(),
    r = !1;
    Object.keys(t).forEach((function(a) {

        var o = t[a].current;
        if (o) {

            r = !0;
            var i = o.style;
            i.transitionDuration = ".3s, .3s, .3s, .06s", n.current  &&  e - n.current < 100  &&  (i.transitionDuration = "0s, 0s")
        }
})), r  &&  (n.current = Date.now())
})),
[t]
}
}
