/**
 * Module: module_844581
 * Original ID: 844581
 */

(e, t, n) => {

    var r = n(283673).default;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = n(304883),
o = r(n(276033)),
i = r(n(266391)),
l = (0, a.forwardRef)((function(e, t) {

    var n = e.didUpdate,
    r = e.getContainer,
    l = e.children,
    u = (0, a.useRef)(),
    c = (0, a.useRef)();
    (0, a.useImperativeHandle)(t, (function() {

        return {
        }
}));
var s = (0, a.useRef)(!1);
return !s.current  &&  (0, i.default)()  &&  (c.current = r(), u.current = c.current.parentNode, s.current = !0), (0, a.useEffect)((function() {

    null  ==  n  ||  n(e)
})), (0, a.useEffect)((function() {

return null   == =  c.current.parentNode  &&  null  ! ==   u.current  &&  u.current.appendChild(c.current),
function() {

    var e;
    null   == =  (e = c.current)  ||  void 0   == =  e  ||  null   == =  (e = e.parentNode)  ||  void 0   == =  e  ||  e.removeChild(c.current)
}
}), []), c.current ? o.default.createPortal(l, c.current) : null
}));
t.default = l
}
