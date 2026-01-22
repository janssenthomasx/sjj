/**
 * Module: module_412912
 * Original ID: 412912
 */

(e, n, t) => {

    var r = t(194243);

    function a(e) {

        return "object"  ==  r(e)  &&  null  !=  e  &&  1   == =  e.nodeType
    }

function o(e, n) {

    return (!n  ||  "hidden"  ! ==   e)  &&  "visible"  ! ==   e  &&  "clip"  ! ==   e
}

function i(e, n) {

    if (e.clientHeight < e.scrollHeight  ||  e.clientWidth < e.scrollWidth) {

        var t = getComputedStyle(e, null);
        return o(t.overflowY, n)  ||  o(t.overflowX, n)  ||  function(e) {

            var n = function(e) {

                if (!e.ownerDocument  ||  !e.ownerDocument.defaultView) return null;
                try {

                    return e.ownerDocument.defaultView.frameElement
                } catch (e) {

                return null
            }
    }(e);
return !!n  &&  (n.clientHeight < e.scrollHeight  ||  n.clientWidth < e.scrollWidth)
}(e)
}
return !1
}

function l(e, n, t, r, a, o, i, l) {

    return o < e  &&  i > n  ||  o > e  &&  i < n ? 0 : o  <=  e  &&  l  <=  t  ||  i  >=  n  &&  l  >=  t ? o - e - r : i > n  &&  l < t  ||  o < e  &&  l > t ? i - n + a : 0
}
e.exports = function(e, n) {

    var t = window,
    r = n.scrollMode,
    o = n.block,
    c = n.inline,
    s = n.boundary,
    u = n.skipOverflowHiddenElements,
    d = "function"  ==  typeof s ? s : function(e) {

        return e  ! ==   s
    };
if (!a(e)) throw new TypeError("Invalid target");
for (var f, p, m = document.scrollingElement  ||  document.documentElement, h = [], b = e; a(b)  &&  d(b);) {

    if ((b = null  ==  (p = (f = b).parentElement) ? f.getRootNode().host  ||  null : p)   == =  m) {

        h.push(b);
        break
    }
null  !=  b  &&  b   == =  document.body  &&  i(b)  &&  !i(document.documentElement)  ||  null  !=  b  &&  i(b, u)  &&  h.push(b)
}
for (var g = t.visualViewport ? t.visualViewport.width : innerWidth, v = t.visualViewport ? t.visualViewport.height : innerHeight, y = window.scrollX  ||  pageXOffset, w = window.scrollY  ||  pageYOffset, x = e.getBoundingClientRect(), k = x.height, O = x.width, E = x.top, C = x.right, P = x.bottom, _ = x.left, M = "start"   == =  o  ||  "nearest"   == =  o ? E : "end"   == =  o ? P : E + k / 2, j = "center"   == =  c ? _ + O / 2 : "end"   == =  c ? C : _, S = [], N = 0; N < h.length; N++) {

    var I = h[N],
    T = I.getBoundingClientRect(),
    D = T.height,
    R = T.width,
    z = T.top,
    A = T.right,
    W = T.bottom,
    L = T.left;
    if ("if-needed"   == =  r  &&  E  >=  0  &&  _  >=  0  &&  P  <=  v  &&  C  <=  g  &&  E  >=  z  &&  P  <=  W  &&  _  >=  L  &&  C  <=  A) return S;
    var F = getComputedStyle(I),
    B = parseInt(F.borderLeftWidth, 10),
    U = parseInt(F.borderTopWidth, 10),
    H = parseInt(F.borderRightWidth, 10),
    Y = parseInt(F.borderBottomWidth, 10),
    X = 0,
    q = 0,
    V = "offsetWidth" in I ? I.offsetWidth - I.clientWidth - B - H : 0,
    K = "offsetHeight" in I ? I.offsetHeight - I.clientHeight - U - Y : 0,
    $ = "offsetWidth" in I ? 0   == =  I.offsetWidth ? 0 : R / I.offsetWidth : 0,
    Z = "offsetHeight" in I ? 0   == =  I.offsetHeight ? 0 : D / I.offsetHeight : 0;
    if (m   == =  I) X = "start"   == =  o ? M : "end"   == =  o ? M - v : "nearest"   == =  o ? l(w, w + v, v, U, Y, w + M, w + M + k, k) : M - v / 2,
    q = "start"   == =  c ? j : "center"   == =  c ? j - g / 2 : "end"   == =  c ? j - g : l(y, y + g, g, B, H, y + j, y + j + O, O),
    X = Math.max(0, X + w),
    q = Math.max(0, q + y);
    else {

        X = "start"   == =  o ? M - z - U : "end"   == =  o ? M - W + Y + K : "nearest"   == =  o ? l(z, W, D, U, Y + K, M, M + k, k) : M - (z + D / 2) + K / 2,
        q = "start"   == =  c ? j - L - B : "center"   == =  c ? j - (L + R / 2) + V / 2 : "end"   == =  c ? j - A + H + V : l(L, A, R, B, H + V, j, j + O, O);
        var G = I.scrollLeft,
        J = I.scrollTop;
        M  +=  J - (X = Math.max(0, Math.min(J + X / Z, I.scrollHeight - D / Z + K))),
        j  +=  G - (q = Math.max(0, Math.min(G + q / $, I.scrollWidth - R / $ + V)))
    }
S.push({

    el: I,
    top: X,
    left: q
})
}
return S
}
}
