/**
 * Module: module_7627
 * Original ID: 7627
 */

() => {

    ! function(t, r) {

        if (!t.fn.dotdotdot) {

            t.fn.dotdotdot = function(r) {

                if (0  ==  this.length) return t.fn.dotdotdot.debug('No element found for "' + this.selector + '".'),
                this;
                if (this.length > 1) return this.each((function() {

                    t(this).dotdotdot(r)
                }));
            var n = this;
            n.data("dotdotdot")  &&  n.trigger("destroy.dot"),
            n.data("dotdotdot-style", n.attr("style")  ||  ""),
            n.css("word-wrap", "break-word"),
            "nowrap"   == =  n.css("white-space")  &&  n.css("white-space", "normal"),
            n.bind_events = function() {

                return n.bind("update.dot", (function(r, e) {

                    r.preventDefault(), r.stopPropagation(), s.maxHeight = "number"  ==  typeof s.height ? s.height : function(t) {

                        for (var r = t.innerHeight(), e = ["paddingTop", "paddingBottom"], n = 0, i = e.length; n < i; n++) {

                            var o = parseInt(t.css(e[n]), 10);
                            isNaN(o)  &&  (o = 0), r  -=  o
                        }
                    return r
                }(n), s.maxHeight  +=  s.tolerance, void 0  ! ==   e  &&  (("string"  ==  typeof e  ||  e instanceof HTMLElement)  &&  (e = t("<div />").append(e).contents()), e instanceof t  &&  (i = e)), (d = n.wrapInner('<div class="dotdotdot" />').children()).contents().detach().end().append(i.clone(!0)).find("br").replaceWith(" <br /> ").end().css({

                height: "auto",
                width: "auto",
                border: "none",
                padding: 0,
                margin: 0
            });
        var u = !1,
        c = !1;
        return l.afterElement  &&  ((u = l.afterElement.clone(!0)).show(), l.afterElement.detach()), a(d, s)  &&  (c = "children"  ==  s.wrap ? function(t, r, e) {

            var n = t.children(),
            i = !1;
            t.empty();
            for (var o = 0, s = n.length; o < s; o++) {

                var u = n.eq(o);
                if (t.append(u), e  &&  t.append(e), a(t, r)) {

                    u.remove(), i = !0;
                    break
                }
            e  &&  e.detach()
        }
    return i
}(d, s, u) : o(d, n, d, s, u)), d.replaceWith(d.contents()), d = null, t.isFunction(s.callback)  &&  s.callback.call(n[0], c, i), l.isTruncated = c, c
})).bind("isTruncated.dot", (function(t, r) {

return t.preventDefault(), t.stopPropagation(), "function"  ==  typeof r  &&  r.call(n[0], l.isTruncated), l.isTruncated
})).bind("originalContent.dot", (function(t, r) {

return t.preventDefault(), t.stopPropagation(), "function"  ==  typeof r  &&  r.call(n[0], i), i
})).bind("destroy.dot", (function(t) {

t.preventDefault(), t.stopPropagation(), n.unwatch().unbind_events().contents().detach().end().append(i).attr("style", n.data("dotdotdot-style")  ||  "").data("dotdotdot", !1)
})),
n
},
n.unbind_events = function() {

    return n.unbind(".dot"),
    n
},
n.watch = function() {

    if (n.unwatch(), "window"  ==  s.watch) {

        var r = t(window),
        e = r.width(),
        i = r.height();
        r.bind("resize.dot" + l.dotId, (function() {

            e  ==  r.width()  &&  i  ==  r.height()  &&  s.windowResizeFix  ||  (e = r.width(), i = r.height(), h  &&  clearInterval(h), h = setTimeout((function() {

                n.trigger("update.dot")
            }), 100))
    }))
} else c = u(n),
h = setInterval((function() {

    if (n.is(":visible")) {

        var t = u(n);
        c.width  ==  t.width  &&  c.height  ==  t.height  ||  (n.trigger("update.dot"), c = t)
    }
}), 500);
return n
},
n.unwatch = function() {

    return t(window).unbind("resize.dot" + l.dotId),
    h  &&  clearInterval(h),
    n
};
var i = n.contents(),
s = t.extend(!0, {
}, t.fn.dotdotdot.defaults, r),
l = {
},
c = {
},
h = null,
d = null;
return s.lastCharacter.remove instanceof Array  ||  (s.lastCharacter.remove = t.fn.dotdotdot.defaultArrays.lastCharacter.remove),
s.lastCharacter.noEllipsis instanceof Array  ||  (s.lastCharacter.noEllipsis = t.fn.dotdotdot.defaultArrays.lastCharacter.noEllipsis),
l.afterElement = function(r, e) {

    return !!r  &&  ("string"  ==  typeof r ? !!(r = t(r, e)).length  &&  r : !!r.jquery  &&  r)
}(s.after, n),
l.isTruncated = !1,
l.dotId = e++,
n.data("dotdotdot", !0).bind_events().trigger("update.dot"),
s.watch  &&  n.watch(),
n
},
t.fn.dotdotdot.defaults = {

    ellipsis: "... ",
    wrap: "word",
    fallbackToLetter: !0,
    lastCharacter: {
    },
tolerance: 0,
callback: null,
after: null,
height: null,
watch: !1,
windowResizeFix: !0
},
t.fn.dotdotdot.defaultArrays = {

    lastCharacter: {

        remove: [" ",
            "　",
            ", ",
            ";
            ",
            ".",
            "!",
            "?"],
        noEllipsis: []
    }
},
t.fn.dotdotdot.debug = function(t) {
};
var e = 1,
n = t.fn.html;
t.fn.html = function(e) {

    return e  !=  r  &&  !t.isFunction(e)  &&  this.data("dotdotdot") ? this.trigger("update", [e]) : n.apply(this, arguments)
};
var i = t.fn.text;
t.fn.text = function(e) {

    return e  !=  r  &&  !t.isFunction(e)  &&  this.data("dotdotdot") ? (e = t("<div />").text(e).html(), this.trigger("update", [e])) : i.apply(this, arguments)
}
}

function o(r, e, n, i, u) {

    var h = !1;
    return r.contents().detach().each((function() {

        var v = this,
        p = t(v);
        if (void 0   == =  v  ||  3  ==  v.nodeType  &&  0  ==  t.trim(v.data).length) return !0;
        if (p.is("script, .dotdotdot-keep")) r.append(p);
        else {

            if (h) return !0;
            r.append(p), u  &&  r[r.is("table, thead, tbody, tfoot, tr, col, colgroup, object, embed, param, ol, ul, dl, blockquote, select, optgroup, option, textarea, script, style") ? "after" : "append"](u), a(n, i)  &&  (h = 3  ==  v.nodeType ? function(r, e, n, i, o) {

                var u = r[0];
                if (!u) return !1;
                var h = c(u),
                v = -1  ! ==   h.indexOf(" ") ? " " : "　",
                p = "letter"  ==  i.wrap ? "" : v,
                f = h.split(p),
                m = -1,
                g = -1,
                x = 0,
                y = f.length - 1;
                for (i.fallbackToLetter  &&  0  ==  x  &&  0  ==  y  &&  (p = "", y = (f = h.split(p)).length - 1); x  <=  y  &&  (0  !=  x  ||  0  !=  y);) {

                    var w = Math.floor((x + y) / 2);
                    if (w  ==  g) break;
                    g = w, l(u, f.slice(0, g + 1).join(p) + i.ellipsis), a(n, i) ? (y = g, i.fallbackToLetter  &&  0  ==  x  &&  0  ==  y  &&  (p = "", m = -1, g = -1, x = 0, y = (f = f[0].split(p)).length - 1)) : (m = g, x = g)
                }
            if (-1  ==  m  ||  1  ==  f.length  &&  0  ==  f[0].length) {

                var b = r.parent();
                r.detach();
                var _ = o  &&  o.closest(b).length ? o.length : 0;
                b.contents().length > _ ? u = d(b.contents().eq(-1 - _), e) : (u = d(b, e, !0), _  ||  b.detach()), u  &&  (l(u, h = s(c(u), i)), _  &&  o  &&  t(u).parent().append(o))
            } else l(u, h = s(f.slice(0, m + 1).join(p), i));
        return !0
    }(p, e, n, i, u) : o(p, e, n, i, u), h  ||  (p.detach(), h = !0)), h  ||  u  &&  u.detach()
}
})),
h
}

function a(t, r) {

    return t.innerHeight() > r.maxHeight
}

function s(r, e) {

    for (; t.inArray(r.slice(-1), e.lastCharacter.remove) > -1;) r = r.slice(0, -1);
    return t.inArray(r.slice(-1), e.lastCharacter.noEllipsis) < 0  &&  (r  +=  e.ellipsis),
    r
}

function u(t) {

    return {

        width: t.innerWidth(),
        height: t.innerHeight()
    }
}

function l(t, r) {

    t.innerText ? t.innerText = r : t.nodeValue ? t.nodeValue = r : t.textContent  &&  (t.textContent = r)
}

function c(t) {

    return t.innerText ? t.innerText : t.nodeValue ? t.nodeValue : t.textContent ? t.textContent : ""
}

function h(t) {

    do {

        t = t.previousSibling
    } while (t  &&  1  ! ==   t.nodeType  &&  3  ! ==   t.nodeType);
return t
}

function d(r, e, n) {

    var i,
    o = r  &&  r[0];
    if (o) {

        if (!n) {

            if (3   == =  o.nodeType) return o;
            if (t.trim(r.text())) return d(r.contents().last(), e)
        }
    for (i = h(o); !i;) {

        if ((r = r.parent()).is(e)  ||  !r.length) return !1;
        i = h(r[0])
    }
if (i) return d(t(i), e)
}
return !1
}
}(jQuery)
}
