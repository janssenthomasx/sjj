/**
 * Module: ImgAnchorPicker
 * Original ID: 960663
 * Exports: ImgAnchorPicker
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImgAnchorPicker = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(815362);
n(750719);
var l = function(e) {

    return e[e.TOP = 0] = "TOP",
    e[e.BOTTOM = 1] = "BOTTOM",
    e[e.LEFT = 2] = "LEFT",
    e[e.RIGHT = 3] = "RIGHT",
    e[e.LEFTTOP = 4] = "LEFTTOP",
    e[e.LEFTBOTTOM = 5] = "LEFTBOTTOM",
    e[e.RIGHTTOP = 6] = "RIGHTTOP",
    e[e.RIGHTBOTTOM = 7] = "RIGHTBOTTOM",
    e[e.BOX = 8] = "BOX",
    e
}(l  ||  {
});
t.ImgAnchorPicker = function() {

    return (0, i.default)((function e(t, n, a) {

        var i = this;
        (0, o.default)(this, e), this._imgUrl = t, this._boxList = n, this._containerMaxSize = a, this._handleElementMap = new Map, this._img = void 0, this.container = void 0, this._isDraggingHandle = !1, this._isDrawing = !1, this._clipBoxVisible = !1, this._clipBox = void 0, this._boxImg = void 0, this.MIN_WIDTH = 50, this.MIN_HEIGHT = 50, this._imgOriginWidth = void 0, this._imgOriginHeight = void 0, this._canvas = void 0, this._anchorPointElements = [], this._handleClassNameMap = new Map([
            [l.TOP, "handle handle-top"],
            [l.BOTTOM, "handle handle-bottom"],
            [l.LEFT, "handle handle-left"],
            [l.RIGHT, "handle handle-right"],
            [l.LEFTTOP, "handle handle-lefttop"],
            [l.LEFTBOTTOM, "handle handle-leftbottom"],
            [l.RIGHTTOP, "handle handle-righttop"],
            [l.RIGHTBOTTOM, "handle handle-rightbottom"]
        ]), this.container = document.createElement("div"), this.container.className = "img-box", this._img = document.createElement("img"), this._img.src = this._imgUrl, this._img.crossOrigin = "anonymous", this._img.onload = function() {

        if (i._imgOriginWidth = i._img.width, i._imgOriginHeight = i._img.height, i._containerMaxSize) {

            var e = i._containerMaxSize,
            t = e.maxWidth,
            n = e.maxHeight,
            a = i._img,
            o = a.width,
            r = a.height;
            o > t  &&  (r  *=  t / o, o = t), r > n  &&  (o  *=  n / r, r = n), i.container.style.width = o + "px", i.container.style.height = r + "px", i._img.style.width = o + "px", i._img.style.height = r + "px"
        }
    i.drawMask(), i.drawAnchorPoints(), i.drawClipBox(), i.onImgLoad()
}, this.container.appendChild(this._img), this._canvas = document.createElement("canvas")
}), [{

    key: "_localBoxList",
    get: function() {

        this._img  &&  this._imgOriginWidth  &&  this._imgOriginHeight  ||  console.warn("Please load an image!");
        var e = this._img.width / this._imgOriginWidth;
        return this._boxList.map((function(t) {

            return {

                box: t.box.map((function(t) {

                    return t * e
                })),
            category: t.category
        }
}))
}
}, {

key: "currentBox",
get: function() {

    if (this._clipBoxVisible) {

        var e = this._img.width / this._imgOriginWidth,
        t = this._getTranslateFromCSSString(this._clipBox.style.transform),
        n = t.translateX,
        a = t.translateY;
        return [Math.max(Math.min(n, this._img.width), 0), Math.max(Math.min(a, this._img.height), 0), Math.max(Math.min(n + this._clipBox.clientWidth, this._img.width), 0), Math.max(Math.min(a + this._clipBox.clientHeight, this._img.height), 0)].map((function(t) {

            return Math.floor(t / e)
        }))
}
}
}, {

key: "drawMask",
value: function() {

    var e = document.createElement("div");
    e.className = "img-mask", e.style.width = this._img.width + "px", e.style.height = this._img.height + "px", e.style.left = this._img.offsetLeft + "px", e.style.top = this._img.offsetTop + "px", this.container.appendChild(e)
}
}, {

key: "drawAnchorPoints",
value: function() {

    var e = this;
    this._localBoxList.forEach((function(t) {

        var n = t.box,
        a = new r.Vector2((n[0] + n[2]) / 2, (n[1] + n[3]) / 2),
        o = document.createElement("div");
        e.container.appendChild(o), o.className = "anchor-point", o.style.left = a.x + "px", o.style.top = a.y + "px", o.addEventListener("click", (function(a) {

            e._addAnimation(e._clipBox, "animation"), e._addAnimation(e._boxImg, "animation");
            var o = new r.Vector2(n[0], n[1]),
            i = n[2] - n[0],
            l = n[3] - n[1];
            e._updateClipBox(o, i, l);
            var s = 0;
            e._clipBox.ontransitionstart = function() {

                return s++
            };
        var c = function() {

            HSApp.App.getApp().userTrackLogger.push("inspiration.imagesearch.pick", {

                description: "灵感图搜，选区",
                param: {

                    type: "point"
                }
        }, {
    })
};
e._clipBoxVisible ? e._clipBox.ontransitionend = function() {

    c(), e.onClipBoxDraw(t.category)
} : (c(), e.setElementVisible(e._clipBox, !0), e._clipBoxVisible = !0, e.onClipBoxDraw(t.category)), a.stopPropagation()
})), o.addEventListener("mousedown", (function(e) {

return e.stopPropagation()
})), o.addEventListener("mouseup", (function(e) {

return e.stopPropagation()
})), e._anchorPointElements.push(o)
}))
}
}, {

key: "drawClipBox",
value: function() {

    this._clipBox = document.createElement("div"), this._clipBox.className = "clip-box", this.setElementVisible(this._clipBox, !1), this._clipBoxVisible = !1;
    var e = document.createElement("div");
    this._clipBox.appendChild(e), e.className = "img-view", this._boxImg = document.createElement("img"), this._boxImg.style.width = this._img.clientWidth + "px", this._boxImg.style.height = this._img.clientHeight + "px", e.appendChild(this._boxImg), this._boxImg.src = this._imgUrl;
    var t = document.createElement("div");
    this._clipBox.appendChild(t), t.className = "handle handle-top";
    var n = document.createElement("div");
    t.appendChild(n), n.className = "handle-area", this._handleElementMap.set(l.TOP, n), this._createMoveHandle(l.TOP), this._createMoveHandle(l.BOTTOM), this._createMoveHandle(l.LEFT), this._createMoveHandle(l.RIGHT), this._createMoveHandle(l.LEFTTOP), this._createMoveHandle(l.LEFTBOTTOM), this._createMoveHandle(l.RIGHTTOP), this._createMoveHandle(l.RIGHTBOTTOM), this._handleEventProcess(), this.container.appendChild(this._clipBox)
}
}, {

key: "_createMoveHandle",
value: function(e) {

    var t = document.createElement("div");
    this._clipBox.appendChild(t);
    var n = document.createElement("div");
    t.appendChild(n), t.className = this._handleClassNameMap.get(e), n.className = "handle-area", this._handleElementMap.set(e, n)
}
}, {

key: "setElementVisible",
value: function(e, t) {

    e  &&  (e.style.display = t ? "" : "none")
}
}, {

key: "_updateClipBox",
value: function(e, t, n) {

    e  &&  (this._clipBox.style.transform = "translateX(".concat(e.x, "px) translateY(").concat(e.y, "px)"), this._boxImg.style.transform = "translateX(".concat(-e.x, "px) translateY(").concat(-e.y, "px)")), void 0  ! ==   t  &&  (this._clipBox.style.width = "".concat(t, "px")), void 0  ! ==   n  &&  (this._clipBox.style.height = "".concat(n, "px"))
}
}, {

key: "_updateClipBoxByPoint",
value: function(e, t) {

    var n = new r.Vector2(Math.min(e.x, t.x), Math.min(e.y, t.y)),
    a = Math.abs(e.x - t.x),
    o = Math.abs(e.y - t.y);
    Math.abs(e.x - t.x) < this.MIN_WIDTH  &&  (e.x - t.x > 0  &&  (n.x = e.x - this.MIN_WIDTH), a = this.MIN_WIDTH), Math.abs(e.y - t.y) < this.MIN_HEIGHT  &&  (e.y - t.y > 0  &&  (n.y = e.y - this.MIN_HEIGHT), o = this.MIN_HEIGHT), this._updateClipBox(n, a, o)
}
}, {

key: "onImgLoad",
value: function() {
}
}, {

key: "onClipBoxDraw",
value: function(e) {
}
}, {

key: "_getTranslateFromCSSString",
value: function(e) {

    return {

        translateX: Number(e.match(/X\((.*?)px/)[1]),
        translateY: Number(e.match(/Y\((.*?)px/)[1])
    }
}
}, {

key: "_calcTranslate",
value: function(e, t, n, a, o) {

    var i = this,
    r = n  ||  this._getTranslateFromCSSString(this._clipBox.style.transform),
    s = r.translateX,
    c = r.translateY,
    u = a  ||  this._clipBox.clientWidth,
    p = o  ||  this._clipBox.clientHeight,
    d = u,
    g = p,
    f = function() {

        g = i._limitValue(g - t.y, i.MIN_HEIGHT, g + c), c = i._limitValue(c + t.y, 0, p + c - i.MIN_HEIGHT)
    },
m = function() {

    g = i._limitValue(g + t.y, i.MIN_HEIGHT, i._img.height - c)
},
h = function() {

    d = i._limitValue(d - t.x, i.MIN_WIDTH, d + s), s = i._limitValue(s + t.x, 0, u + s - i.MIN_HEIGHT)
},
y = function() {

    d = i._limitValue(d + t.x, i.MIN_WIDTH, i._img.width - s)
};
switch (e) {

    case l.BOX:
    s = this._limitValue(s + t.x, 0, this._img.width - u), c = this._limitValue(c + t.y, 0, this._img.height - p);
    break;
    case l.TOP:
    f();
    break;
    case l.BOTTOM:
    m();
    break;
    case l.LEFT:
    h();
    break;
    case l.RIGHT:
    y();
    break;
    case l.LEFTTOP:
    h(), f();
    break;
    case l.LEFTBOTTOM:
    h(), m();
    break;
    case l.RIGHTTOP:
    y(), f();
    break;
    case l.RIGHTBOTTOM:
    y(), m()
}
return {

    translate: {

        translateX: s,
        translateY: c
    },
height: g,
width: d
}
}
}, {

key: "_handleEventProcess",
value: function() {

    var e, t, n, a, o, i, s = this;
    this._handleElementMap.forEach((function(e, l) {

        e.addEventListener("mousedown", (function(e) {

            s._removeAnimation(s._clipBox, "animation"), s._removeAnimation(s._boxImg, "animation"), s._isDraggingHandle = !0, n = s._getTranslateFromCSSString(s._clipBox.style.transform), a = s._clipBox.clientWidth, o = s._clipBox.clientHeight, i = new r.Vector2(e.screenX, e.screenY), t = l, e.stopPropagation()
        }))
})), this._clipBox.addEventListener("mousedown", (function(e) {

s._removeAnimation(s._clipBox, "animation"), s._removeAnimation(s._boxImg, "animation"), s._isDraggingHandle = !0, i = new r.Vector2(e.screenX, e.screenY), n = s._getTranslateFromCSSString(s._clipBox.style.transform), a = s._clipBox.clientWidth, o = s._clipBox.clientHeight, t = l.BOX
})), this.container.addEventListener("mousedown", (function(t) {

s._isDrawing  ||  s._isDraggingHandle  ||  (s._removeAnimation(s._clipBox, "animation"), s._removeAnimation(s._boxImg, "animation"), s._isDrawing = !0, e = new r.Vector2(t.offsetX, t.offsetY), s._updateClipBox(e, s.MIN_WIDTH, s.MIN_HEIGHT), n = s._getTranslateFromCSSString(s._clipBox.style.transform), a = s._clipBox.clientWidth, o = s._clipBox.clientHeight, s.setElementVisible(s._clipBox, !0), s._clipBoxVisible = !0, s._handleElementMap.forEach((function() {

    s._clipBox.style.pointerEvents = "none"
})), s._anchorPointElements.forEach((function(e) {

return s.setElementVisible(e, !1)
})))
})), this.container.addEventListener("mouseup", (function() {

s._isDraggingHandle = !1, s._isDrawing = !1, s._handleElementMap.forEach((function() {

    s._clipBox.style.pointerEvents = ""
})), s._anchorPointElements.forEach((function(e) {

return s.setElementVisible(e, !0)
})), HSApp.App.getApp().userTrackLogger.push("inspiration.imagesearch.pick", {

description: "灵感图搜，选区",
param: {

    type: "box"
}
}, {
}), s.onClipBoxDraw()
})), document.body.addEventListener("mousemove", (function(l) {

if (s._isDraggingHandle) {

    var c = new r.Vector2(l.screenX - i.x, l.screenY - i.y),
    u = s._calcTranslate(t, c, n, a, o),
    p = u.translate,
    d = u.width,
    g = u.height;
    s._updateClipBox(new r.Vector2(p.translateX, p.translateY), d, g)
} else s._isDrawing  &&  s._updateClipBoxByPoint(e, new r.Vector2(l.offsetX, l.offsetY))
}))
}
}, {

key: "captureImage",
value: function() {

    var e = this._canvas.getContext("2d");
    if (this._clipBoxVisible) {

        var t = this.currentBox,
        n = t[2] - t[0],
        a = t[3] - t[1];
        return this._canvas.width = n, this._canvas.height = a, e.drawImage(this._img, t[0], t[1], n, a, 0, 0, n, a), this._canvas.toDataURL()
    }
}
}, {

key: "_addAnimation",
value: function(e, t) {

    -1   == =  e.className.search(t)  &&  (e.className  +=  " " + t)
}
}, {

key: "_removeAnimation",
value: function(e, t) {

    var n = e.className.search(" " + t);
    if (-1  ! ==   n) {

        var a = e.className.split("");
        a.splice(n, t.length + 1), e.className = a.join("")
    }
}
}, {

key: "_limitValue",
value: function(e, t, n) {

    return Math.max(Math.min(e, n), t)
}
}])
}()
}
