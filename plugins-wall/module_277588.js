/**
 * Module: module_277588
 * Original ID: 277588
 */

(e, t, n) => {

    "use strict";
    n.r(t);
    n(544786);
    (function(e) {

        e.fn.svgPan = function(t, n, i, a, o) {

            return n = void 0   == =  n  ||  n, i = void 0   == =  i  ||  i, a = void 0  ! ==   a  &&  a, o = void 0  ! ==   o ? o : .2, e.each(this, (function(r, l) {

                var s, c = e(l);
                if (c.is("svg")  &&  !0  ! ==   c.data("SVGPan")) {

                    if (!(s = c.find("#" + t)[0])) throw "Could not find viewport with id #" + t;
                    ! function(t, n, i, a, o, r) {

                        var l, s, c, u = 0,
                        d = e(t),
                        p = d.parent(),
                        g = d.offset(),
                        h = Math.abs(d.offset().left) > 1e5,
                        f = !1,
                        m = function(n) {

                            n = n  ||  window.event;
                            var i, a = t.createSVGPoint(),
                            o = n.offsetX  ||  n.pageX - e(n.target).offset().left,
                            r = n.offsetY  ||  n.pageY - e(n.target).offset().top;
                            return HSApp.Util.UserAgent.isIE()  &&  (o = n.pageX - p.offset().left, r = n.pageY - p.offset().top), void 0  ! ==   o  &&  void 0  ! ==   r  ||  (i = h ? p.offset() : g, o = n.pageX - i.left, r = n.pageY - i.top), a.x = o, a.y = r, a
                        },
                    v = function(e, t) {

                        var n = "matrix(" + t.a + ", " + t.b + ", " + t.c + ", " + t.d + ", " + t.e + ", " + t.f + ")";
                        e.setAttribute("transform", n)
                    },
                y = function(e) {

                    if (a  &&  f) {

                        e.preventDefault  &&  e.preventDefault(), e.returnValue = !1, g = d.offset();
                        var i, o = e.wheelDelta ? e.wheelDelta / 360 : e.detail / -9,
                        l = Math.pow(1 + r, o),
                        s = n,
                        u = m(e);
                        u = u.matrixTransform(s.getCTM().inverse()), i = t.createSVGMatrix().translate(u.x, u.y).scale(l).translate(-u.x, -u.y);
                        var p = s.getCTM().multiply(i);
                        if (!(p.a > 5  ||  p.a < .8)) {

                            v(s, p), void 0   == =  c  &&  (c = s.getCTM().inverse()), c = c.multiply(i.inverse());
                            var h = t.querySelectorAll(".no-scaling");
                            h.length  &&  [].forEach.call(h, (function(e) {

                                hsw.plugin.underlayimg  &&  hsw.plugin.underlayimg.Util  &&  hsw.plugin.underlayimg.Util.updatePoints(e, 14 / p.a), e.setAttribute("stroke-width", 1 / p.a)
                            }))
                    }
            }
    },
A = function(e) {

    e.preventDefault  &&  e.preventDefault(), e.returnValue = !1;
    var a, r = n;
    1   == =  u  &&  i ? (a = m(e).matrixTransform(c), v(r, c.inverse().translate(a.x - s.x, a.y - s.y))) : 2   == =  u  &&  o  &&  (a = m(e).matrixTransform(r.getCTM().inverse()), v(l, t.createSVGMatrix().translate(a.x - s.x, a.y - s.y).multiply(r.getCTM().inverse()).multiply(l.getCTM())), s = a)
};
d.bind("mouseup", (function(e) {

    e.preventDefault  &&  e.preventDefault(), e.returnValue = !1, 1  ! ==   u  &&  2  ! ==   u  ||  (u = 0)
})).bind("mousedown", (function(e) {

e.preventDefault  &&  e.preventDefault(), e.returnValue = !1;
var t = n;
"svg"  ! ==   e.target.tagName  &&  o ? (u = 2, l = e.target, c = t.getCTM().inverse(), s = m(e).matrixTransform(c)) : (u = 1, c = t.getCTM().inverse(), s = m(e).matrixTransform(c))
})).bind("mouseenter", (function(e) {

f  ||  (g = d.offset(), d.bind("mousemove", A), f = !0)
})).bind("mouseleave", (function(e) {

f  &&  (d.unbind("mousemove", A), f = !1), u = 0
})), window.addEventListener("mousewheel", y, !1), window.addEventListener("DOMMouseScroll", y, !1)
}(c[0], s, n, i, a, o)
}
}))
}
})(jQuery)
}
