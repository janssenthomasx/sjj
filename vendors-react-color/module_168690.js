/**
 * Module: module_168690
 * Original ID: 168690
 */

(e, t, n) => {

    t.__esModule = !0,
    t.nameShape = void 0,
    t.transitionTimeout = function(e) {

        var t = "transition" + e + "Timeout",
        n = "transition" + e;
        return function(e) {

            if (e[n]) {

                if (null  ==  e[t]) return new Error(t + " wasn't supplied to CSSTransitionGroup: this can cause unreliable animations and won't be supported in a future version of React. See https://fb.me/react-animation-transition-group-timeout for more information.");
                if ("number"  !=  typeof e[t]) return new Error(t + " must be a number (in milliseconds)")
            }
        return null
    }
};
a(n(304883));
var r = a(n(526209));

function a(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
t.nameShape = r.default.oneOfType([r.default.string, r.default.shape({

        enter: r.default.string,
        leave: r.default.string,
        active: r.default.string
    }), r.default.shape({

    enter: r.default.string,
    enterActive: r.default.string,
    leave: r.default.string,
    leaveActive: r.default.string,
    appear: r.default.string,
    appearActive: r.default.string
})])
}
