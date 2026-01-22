/**
 * Module: module_2804
 * Original ID: 2804
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.accessibleTarget = r.AccessibilityManager = void 0;
var n = e(4777),
i = e(1921),
o = {

    accessible: !1,
    accessibleTitle: null,
    accessibleHint: null,
    tabIndex: 0,
    _accessibleActive: !1,
    _accessibleDiv: !1,
    accessibleType: "button",
    accessiblePointerEvents: "auto",
    accessibleChildren: !0
};
r.accessibleTarget = o,
i.DisplayObject.mixin(o);
var a = 100,
s = function(t) {

    this._hookDiv = null,
    (n.isMobile.tablet  ||  n.isMobile.phone)  &&  this.createTouchHook();
    var r = document.createElement("div");
    r.style.width = a + "px",
    r.style.height = a + "px",
    r.style.position = "absolute",
    r.style.top = "0px",
    r.style.left = "0px",
    r.style.zIndex = 2,
    this.div = r,
    this.pool = [],
    this.renderId = 0,
    this.debug = !1,
    this.renderer = t,
    this.children = [],
    this._onKeyDown = this._onKeyDown.bind(this),
    this._onMouseMove = this._onMouseMove.bind(this),
    this.isActive = !1,
    this.isMobileAccessibility = !1,
    this.androidUpdateCount = 0,
    this.androidUpdateFrequency = 500,
    window.addEventListener("keydown", this._onKeyDown, !1)
};
r.AccessibilityManager = s,
s.prototype.createTouchHook = function() {

    var t = this,
    r = document.createElement("button");
    r.style.width = "1px",
    r.style.height = "1px",
    r.style.position = "absolute",
    r.style.top = "-1000px",
    r.style.left = "-1000px",
    r.style.zIndex = 2,
    r.style.backgroundColor = "#FF0000",
    r.title = "select to enable accessability for this content",
    r.addEventListener("focus", (function() {

        t.isMobileAccessibility = !0, t.activate(), t.destroyTouchHook()
    })),
document.body.appendChild(r),
this._hookDiv = r
},
s.prototype.destroyTouchHook = function() {

    this._hookDiv  &&  (document.body.removeChild(this._hookDiv), this._hookDiv = null)
},
s.prototype.activate = function() {

    this.isActive  ||  (this.isActive = !0, window.document.addEventListener("mousemove", this._onMouseMove, !0), window.removeEventListener("keydown", this._onKeyDown, !1), this.renderer.on("postrender", this.update, this), this.renderer.view.parentNode  &&  this.renderer.view.parentNode.appendChild(this.div))
},
s.prototype.deactivate = function() {

    this.isActive  &&  !this.isMobileAccessibility  &&  (this.isActive = !1, window.document.removeEventListener("mousemove", this._onMouseMove, !0), window.addEventListener("keydown", this._onKeyDown, !1), this.renderer.off("postrender", this.update), this.div.parentNode  &&  this.div.parentNode.removeChild(this.div))
},
s.prototype.updateAccessibleObjects = function(t) {

    if (t.visible  &&  t.accessibleChildren) {

        t.accessible  &&  t.interactive  &&  (t._accessibleActive  ||  this.addChild(t), t.renderId = this.renderId);
        for (var r = t.children, e = 0; e < r.length; e++) this.updateAccessibleObjects(r[e])
    }
},
s.prototype.update = function() {

    var t = performance.now();
    if (!(n.isMobile.android.device  &&  t < this.androidUpdateCount)  &&  (this.androidUpdateCount = t + this.androidUpdateFrequency, this.renderer.renderingToScreen)) {

        this.updateAccessibleObjects(this.renderer._lastObjectRendered);
        var r = this.renderer.view.getBoundingClientRect(),
        e = this.renderer.resolution,
        i = r.width / this.renderer.width * e,
        o = r.height / this.renderer.height * e,
        a = this.div;
        a.style.left = r.left + "px",
        a.style.top = r.top + "px",
        a.style.width = this.renderer.width + "px",
        a.style.height = this.renderer.height + "px";
        for (var s = 0; s < this.children.length; s++) {

            var u = this.children[s];
            if (u.renderId  ! ==   this.renderId) u._accessibleActive = !1,
            (0, n.removeItems)(this.children, s, 1),
            this.div.removeChild(u._accessibleDiv),
            this.pool.push(u._accessibleDiv),
            u._accessibleDiv = null,
            s--;
            else {

                a = u._accessibleDiv;
                var l = u.hitArea,
                c = u.worldTransform;
                u.hitArea ? (a.style.left = (c.tx + l.x * c.a) * i + "px", a.style.top = (c.ty + l.y * c.d) * o + "px", a.style.width = l.width * c.a * i + "px", a.style.height = l.height * c.d * o + "px") : (l = u.getBounds(), this.capHitArea(l), a.style.left = l.x * i + "px", a.style.top = l.y * o + "px", a.style.width = l.width * i + "px", a.style.height = l.height * o + "px", a.title  ! ==   u.accessibleTitle  &&  null  ! ==   u.accessibleTitle  &&  (a.title = u.accessibleTitle), a.getAttribute("aria-label")  ! ==   u.accessibleHint  &&  null  ! ==   u.accessibleHint  &&  a.setAttribute("aria-label", u.accessibleHint)),
                u.accessibleTitle   == =  a.title  &&  u.tabIndex   == =  a.tabIndex  ||  (a.title = u.accessibleTitle, a.tabIndex = u.tabIndex, this.debug  &&  this.updateDebugHTML(a))
            }
    }
this.renderId++
}
},
s.prototype.updateDebugHTML = function(t) {

    t.innerHTML = "type: " + t.type + "</br> title : " + t.title + "</br> tabIndex: " + t.tabIndex
},
s.prototype.capHitArea = function(t) {

    t.x < 0  &&  (t.width  +=  t.x, t.x = 0),
    t.y < 0  &&  (t.height  +=  t.y, t.y = 0),
    t.x + t.width > this.renderer.width  &&  (t.width = this.renderer.width - t.x),
    t.y + t.height > this.renderer.height  &&  (t.height = this.renderer.height - t.y)
},
s.prototype.addChild = function(t) {

    var r = this.pool.pop();
    r  ||  ((r = document.createElement("button")).style.width = a + "px", r.style.height = a + "px", r.style.backgroundColor = this.debug ? "rgba(255, 255, 255, 0.5)" : "transparent", r.style.position = "absolute", r.style.zIndex = 2, r.style.borderStyle = "none", navigator.userAgent.toLowerCase().indexOf("chrome") > -1 ? r.setAttribute("aria-live", "off") : r.setAttribute("aria-live", "polite"), navigator.userAgent.match(/rv:.*Gecko\//) ? r.setAttribute("aria-relevant", "additions") : r.setAttribute("aria-relevant", "text"), r.addEventListener("click", this._onClick.bind(this)), r.addEventListener("focus", this._onFocus.bind(this)), r.addEventListener("focusout", this._onFocusOut.bind(this))),
    r.style.pointerEvents = t.accessiblePointerEvents,
    r.type = t.accessibleType,
    t.accessibleTitle  &&  null  ! ==   t.accessibleTitle ? r.title = t.accessibleTitle : t.accessibleHint  &&  null  ! ==   t.accessibleHint  ||  (r.title = "displayObject " + t.tabIndex),
    t.accessibleHint  &&  null  ! ==   t.accessibleHint  &&  r.setAttribute("aria-label", t.accessibleHint),
    this.debug  &&  this.updateDebugHTML(r),
    t._accessibleActive = !0,
    t._accessibleDiv = r,
    r.displayObject = t,
    this.children.push(t),
    this.div.appendChild(t._accessibleDiv),
    t._accessibleDiv.tabIndex = t.tabIndex
},
s.prototype._onClick = function(t) {

    var r = this.renderer.plugins.interaction;
    r.dispatchEvent(t.target.displayObject, "click", r.eventData),
    r.dispatchEvent(t.target.displayObject, "pointertap", r.eventData),
    r.dispatchEvent(t.target.displayObject, "tap", r.eventData)
},
s.prototype._onFocus = function(t) {

    t.target.getAttribute("aria-live", "off")  ||  t.target.setAttribute("aria-live", "assertive");
    var r = this.renderer.plugins.interaction;
    r.dispatchEvent(t.target.displayObject, "mouseover", r.eventData)
},
s.prototype._onFocusOut = function(t) {

    t.target.getAttribute("aria-live", "off")  ||  t.target.setAttribute("aria-live", "polite");
    var r = this.renderer.plugins.interaction;
    r.dispatchEvent(t.target.displayObject, "mouseout", r.eventData)
},
s.prototype._onKeyDown = function(t) {

    9   == =  t.keyCode  &&  this.activate()
},
s.prototype._onMouseMove = function(t) {

    0   == =  t.movementX  &&  0   == =  t.movementY  ||  this.deactivate()
},
s.prototype.destroy = function() {

    this.destroyTouchHook(),
    this.div = null;
    for (var t = 0; t < this.children.length; t++) this.children[t].div = null;
    window.document.removeEventListener("mousemove", this._onMouseMove, !0),
    window.removeEventListener("keydown", this._onKeyDown),
    this.pool = null,
    this.children = null,
    this.renderer = null
}
}
