/**
 * Module: module_1880
 * Original ID: 1880
 */

(e, t, n) => {

    var r = n(797560),
    a = n(194243);

    function o(e, t) {

        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {

            var r = Object.getOwnPropertySymbols(e);
            t  &&  (r = r.filter((function(t) {

                return Object.getOwnPropertyDescriptor(e, t).enumerable
            }))),
        n.push.apply(n, r)
    }
return n
}

function i(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? o(Object(n), !0).forEach((function(t) {

        r(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.addClassName = p,
t.addEvent = function(e, t, n, r) {

    if (!e) return;
    var a = i({

        capture: !0
    }, r);
e.addEventListener ? e.addEventListener(t, n, a) : e.attachEvent ? e.attachEvent("on" + t, n) : e["on" + t] = n
},
t.addUserSelectStyles = function(e) {

    if (!e) return;
    var t = e.getElementById("react-draggable-style-el");
    t  ||  ((t = e.createElement("style")).type = "text/css", t.id = "react-draggable-style-el", t.innerHTML = ".react-draggable-transparent-selection *::-moz-selection {
        all: inherit;
    }\n", t.innerHTML  +=  ".react-draggable-transparent-selection *::selection {
    all: inherit;
}\n", e.getElementsByTagName("head")[0].appendChild(t));
e.body  &&  p(e.body, "react-draggable-transparent-selection")
},
t.createCSSTransform = function(e, t) {

    var n = f(e, t, "px");
    return r({
    }, (0, u.browserPrefixToKey)("transform", u.default), n)
},
t.createSVGTransform = function(e, t) {

    return f(e, t, "")
},
t.getTouch = function(e, t) {

    return e.targetTouches  &&  (0, l.findInArray)(e.targetTouches, (function(e) {

        return t   == =  e.identifier
    }))  ||  e.changedTouches  &&  (0, l.findInArray)(e.changedTouches, (function(e) {

    return t   == =  e.identifier
}))
},
t.getTouchIdentifier = function(e) {

    if (e.targetTouches  &&  e.targetTouches[0]) return e.targetTouches[0].identifier;
    if (e.changedTouches  &&  e.changedTouches[0]) return e.changedTouches[0].identifier
},
t.getTranslation = f,
t.innerHeight = function(e) {

    var t = e.clientHeight,
    n = e.ownerDocument.defaultView.getComputedStyle(e);
    return t  -=  (0, l.int)(n.paddingTop),
    t  -=  (0, l.int)(n.paddingBottom)
},
t.innerWidth = function(e) {

    var t = e.clientWidth,
    n = e.ownerDocument.defaultView.getComputedStyle(e);
    return t  -=  (0, l.int)(n.paddingLeft),
    t  -=  (0, l.int)(n.paddingRight)
},
t.matchesSelector = s,
t.matchesSelectorAndParentsTo = function(e, t, n) {

    var r = e;
    do {

        if (s(r, t)) return !0;
        if (r   == =  n) return !1;
        r = r.parentNode
    } while (r);
return !1
},
t.offsetXYFromParent = function(e, t, n) {

    var r = t   == =  t.ownerDocument.body ? {

        left: 0,
        top: 0
    } : t.getBoundingClientRect(),
a = (e.clientX + t.scrollLeft - r.left) / n,
o = (e.clientY + t.scrollTop - r.top) / n;
return {

    x: a,
    y: o
}
},
t.outerHeight = function(e) {

    var t = e.clientHeight,
    n = e.ownerDocument.defaultView.getComputedStyle(e);
    return t  +=  (0, l.int)(n.borderTopWidth),
    t  +=  (0, l.int)(n.borderBottomWidth)
},
t.outerWidth = function(e) {

    var t = e.clientWidth,
    n = e.ownerDocument.defaultView.getComputedStyle(e);
    return t  +=  (0, l.int)(n.borderLeftWidth),
    t  +=  (0, l.int)(n.borderRightWidth)
},
t.removeClassName = v,
t.removeEvent = function(e, t, n, r) {

    if (!e) return;
    var a = i({

        capture: !0
    }, r);
e.removeEventListener ? e.removeEventListener(t, n, a) : e.detachEvent ? e.detachEvent("on" + t, n) : e["on" + t] = null
},
t.scheduleRemoveUserSelectStyles = function(e) {

    window.requestAnimationFrame ? window.requestAnimationFrame((function() {

        d(e)
    })) : d(e)
};
var l = n(610323),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(991533));
var c = "";

function s(e, t) {

    return c  ||  (c = (0, l.findInArray)(["matches", "webkitMatchesSelector", "mozMatchesSelector", "msMatchesSelector", "oMatchesSelector"], (function(t) {

        return (0, l.isFunction)(e[t])
    }))),
!!(0, l.isFunction)(e[c])  &&  e[c](t)
}

function f(e, t, n) {

    var r = e.x,
    a = e.y,
    o = "translate(".concat(r).concat(n, ", ").concat(a).concat(n, ")");
    if (t) {

        var i = "".concat("string"  ==  typeof t.x ? t.x : t.x + n),
        l = "".concat("string"  ==  typeof t.y ? t.y : t.y + n);
        o = "translate(".concat(i, ", ").concat(l, ")") + o
    }
return o
}

function d(e) {

    if (e) try {

        if (e.body  &&  v(e.body, "react-draggable-transparent-selection"), e.selection) e.selection.empty();
        else {

            var t = (e.defaultView  ||  window).getSelection();
            t  &&  "Caret"  ! ==   t.type  &&  t.removeAllRanges()
        }
} catch (e) {
}
}

function p(e, t) {

    e.classList ? e.classList.add(t) : e.className.match(new RegExp("(?:^|\\s)".concat(t, "(?!\\S)")))  ||  (e.className  +=  " ".concat(t))
}

function v(e, t) {

    e.classList ? e.classList.remove(t) : e.className = e.className.replace(new RegExp("(?:^|\\s)".concat(t, "(?!\\S)"), "g"), "")
}
}
