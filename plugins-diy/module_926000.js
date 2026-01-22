/**
 * Module: module_926000
 * Original ID: 926000
 */

(e, t, n) => {

    var a = n(684190),
    o = n(999944),
    i = n(126007),
    r = n(474653),
    l = n(690294);

    function s(e, t, n) {

        return t = r(t),
        i(e, c() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
var d = function(e) {

    "use strict";

    function t(e) {

        return a(this, t),
        s(this, t, [e])
    }
return l(t, e),
o(t, [{

        key: "onActivate",
        value: function() {
        }
}, {

key: "onDeactivate",
value: function() {
}
}, {

key: "getToolbarId",
value: function() {

    return ""
}
}, {

key: "onActivateToolbar",
value: function(e) {

    return !0
}
}])
}(HSApp.Environment.CommonEnvironment);
e.exports = {

    CustomizedModelingEnv: d
}
}
