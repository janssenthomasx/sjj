/**
 * Module: module_815421
 * Original ID: 815421
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(997725);
var u = "plugin_customizedModeling_top_bar_edit_cookie",
p = (React.Component, t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "create",
        value: function() {

            if (!e.getCookie()) {

                var t = document.querySelector('li[data-toolbar-path="plugin_customized_toolBar_edit"]');
                if (t) {

                    var n = document.createElement("div");
                    n.setAttribute("id", "top-bar-edit-tip"), t.appendChild(n)
                }
        }
}
}, {

key: "getCookie",
value: function() {

    return $.cookie(u)
}
}, {

key: "setCookie",
value: function() {

    $.cookie(u, !0)
}
}, {

key: "destroy",
value: function() {

    var t = document.getElementById("top-bar-edit-tip");
    t  &&  (ReactDOM.unmountComponentAtNode(t), t.parentNode.removeChild(t)), e.setCookie()
}
}])
}())
}
