/**
 * Module: module_699060
 * Original ID: 699060
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = arguments.length  <=  1  ||  void 0   == =  arguments[1] ? a.default : arguments[1],
    n = arguments[2];
    (0, u.default)((0, o.default)(t)  ||  (0, l.default)(t), "Expected payloadCreator to be a function, undefined or null");
    var r = (0, l.default)(t) ? a.default : t,
    c = function() {

        var t = (arguments.length  <=  0 ? void 0 : arguments[0]) instanceof Error,
        a = {

            type: e
        },
    l = t ? arguments.length  <=  0 ? void 0 : arguments[0] : r.apply(void 0, arguments);
    return (0, i.default)(l)  ||  (a.payload = l),
    (t  ||  l instanceof Error)  &&  (a.error = !0),
    (0, o.default)(n)  &&  (a.meta = n.apply(void 0, arguments)),
    a
};
return c.toString = function() {

    return e.toString()
},
c
};
var a = r(n(843509)),
o = r(n(865735)),
i = r(n(563683)),
l = r(n(154446)),
u = r(n(490126))
}
