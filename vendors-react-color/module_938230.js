/**
 * Module: module_938230
 * Original ID: 938230
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    if ("undefined"  ==  typeof MessageChannel)(0, a.default)(e);
    else {

        var t = new MessageChannel;
        t.port1.onmessage = function() {

            return e()
        },
    t.port2.postMessage(void 0)
}
};
var a = r(n(967297))
}
