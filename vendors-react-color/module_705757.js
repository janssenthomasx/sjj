/**
 * Module: module_705757
 * Original ID: 705757
 */

(e, t, n) => {

    var r = n(283673).default;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t,
    n = u(e);
    if (n) return n;
    return e instanceof o.default.Component ? null   == =  (t = i.default.findDOMNode)  ||  void 0   == =  t ? void 0 : t.call(i.default, e) : null
},
t.getDOM = u,
t.isDOM = l;
var a = r(n(194243)),
o = r(n(304883)),
i = r(n(276033));

function l(e) {

    return e instanceof HTMLElement  ||  e instanceof SVGElement
}

function u(e) {

    return e  &&  "object"   == =  (0, a.default)(e)  &&  l(e.nativeElement) ? e.nativeElement : l(e) ? e : null
}
}
