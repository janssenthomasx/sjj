/**
 * Module: module_465040
 * Original ID: 465040
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var a = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
o = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var r = t[n];
            r.enumerable = r.enumerable  ||  !1,
            r.configurable = !0,
            "value" in r  &&  (r.writable = !0),
            Object.defineProperty(e, r.key, r)
        }
}
return function(t, n, r) {

    return n  &&  e(t.prototype, n),
    r  &&  e(t, r),
    t
}
}(),
i = n(304883),
l = s(i),
u = s(n(526209)),
c = s(n(34684));

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var f = ["dragMode",
    "aspectRatio",
    "data",
    "crop",
    "viewMode",
    "preview",
    "responsive",
    "restore",
    "checkCrossOrigin",
    "checkOrientation",
    "modal",
    "guides",
    "center",
    "highlight",
    "background",
    "autoCrop",
    "autoCropArea",
    "movable",
    "rotatable",
    "scalable",
    "zoomable",
    "zoomOnTouch",
    "zoomOnWheel",
    "wheelZoomRation",
    "cropBoxMovable",
    "cropBoxResizable",
    "toggleDragModeOnDblclick",
    "minContainerWidth",
    "minContainerHeight",
    "minCanvasWidth",
    "minCanvasHeight",
    "minCropBoxWidth",
    "minCropBoxHeight",
    "ready",
    "cropstart",
    "cropmove",
    "cropend",
    "zoom"],
d = f.slice(4),
p = function(e) {

    function t() {

        return function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t),
    function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).apply(this, arguments))
}
return function(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function, not " + r(t));
    e.prototype = Object.create(t  &&  t.prototype, {

        constructor: {

            value: e,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
}),
t  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
}(t, e),
o(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this,
            t = Object.keys(this.props).filter((function(e) {

                return -1  ! ==   f.indexOf(e)
            })).reduce((function(t, n) {

            return a({
            }, t, (r = {
        }, o = n, i = e.props[n], o in r ? Object.defineProperty(r, o, {

        value: i,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : r[o] = i, r));
var r, o, i
}), {
});
this.cropper = new c.default(this.img, t)
}
}, {

key: "componentWillReceiveProps",
value: function(e) {

    var t = this;
    e.src  ! ==   this.props.src  &&  this.cropper.reset().clear().replace(e.src), e.aspectRatio  ! ==   this.props.aspectRatio  &&  this.setAspectRatio(e.aspectRatio), e.data  ! ==   this.props.data  &&  this.setData(e.data), e.dragMode  ! ==   this.props.dragMode  &&  this.setDragMode(e.dragMode), e.cropBoxData  ! ==   this.props.cropBoxData  &&  this.setCropBoxData(e.cropBoxData), e.canvasData  ! ==   this.props.canvasData  &&  this.setCanvasData(e.canvasData), e.moveTo  ! ==   this.props.moveTo  &&  (e.moveTo.length > 1 ? this.moveTo(e.moveTo[0], e.moveTo[1]) : this.moveTo(e.moveTo[0])), e.zoomTo  ! ==   this.props.zoomTo  &&  this.zoomTo(e.zoomTo), e.rotateTo  ! ==   this.props.rotateTo  &&  this.rotateTo(e.rotateTo), e.scaleX  ! ==   this.props.scaleX  &&  this.scaleX(e.scaleX), e.scaleY  ! ==   this.props.scaleY  &&  this.scaleY(e.scaleY), e.enable  ! ==   this.props.enable  &&  (e.enable ? this.enable() : this.disable()), Object.keys(e).forEach((function(n) {

        var r = e[n]  ! ==   t.props[n],
        a = -1  ! ==   d.indexOf(n);
        if ("function"  ==  typeof e[n]  &&  "function"  ==  typeof t.props[n]  &&  (r = e[n].toString()  ! ==   t.props[n].toString()), r  &&  a) throw new Error("prop: " + n + " can't be change after componentDidMount")
    }))
}
}, {

key: "componentWillUnmount",
value: function() {

    this.img  &&  (this.cropper.destroy(), delete this.img, delete this.cropper)
}
}, {

key: "setDragMode",
value: function(e) {

    return this.cropper.setDragMode(e)
}
}, {

key: "setAspectRatio",
value: function(e) {

    return this.cropper.setAspectRatio(e)
}
}, {

key: "getCroppedCanvas",
value: function(e) {

    return this.cropper.getCroppedCanvas(e)
}
}, {

key: "setCropBoxData",
value: function(e) {

    return this.cropper.setCropBoxData(e)
}
}, {

key: "getCropBoxData",
value: function() {

    return this.cropper.getCropBoxData()
}
}, {

key: "setCanvasData",
value: function(e) {

    return this.cropper.setCanvasData(e)
}
}, {

key: "getCanvasData",
value: function() {

    return this.cropper.getCanvasData()
}
}, {

key: "getImageData",
value: function() {

    return this.cropper.getImageData()
}
}, {

key: "getContainerData",
value: function() {

    return this.cropper.getContainerData()
}
}, {

key: "setData",
value: function(e) {

    return this.cropper.setData(e)
}
}, {

key: "getData",
value: function(e) {

    return this.cropper.getData(e)
}
}, {

key: "crop",
value: function() {

    return this.cropper.crop()
}
}, {

key: "move",
value: function(e, t) {

    return this.cropper.move(e, t)
}
}, {

key: "moveTo",
value: function(e, t) {

    return this.cropper.moveTo(e, t)
}
}, {

key: "zoom",
value: function(e) {

    return this.cropper.zoom(e)
}
}, {

key: "zoomTo",
value: function(e) {

    return this.cropper.zoomTo(e)
}
}, {

key: "rotate",
value: function(e) {

    return this.cropper.rotate(e)
}
}, {

key: "rotateTo",
value: function(e) {

    return this.cropper.rotateTo(e)
}
}, {

key: "enable",
value: function() {

    return this.cropper.enable()
}
}, {

key: "disable",
value: function() {

    return this.cropper.disable()
}
}, {

key: "reset",
value: function() {

    return this.cropper.reset()
}
}, {

key: "clear",
value: function() {

    return this.cropper.clear()
}
}, {

key: "replace",
value: function(e, t) {

    return this.cropper.replace(e, t)
}
}, {

key: "scale",
value: function(e, t) {

    return this.cropper.scale(e, t)
}
}, {

key: "scaleX",
value: function(e) {

    return this.cropper.scaleX(e)
}
}, {

key: "scaleY",
value: function(e) {

    return this.cropper.scaleY(e)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.src,
    r = t.alt,
    a = t.crossOrigin;
    return l.default.createElement("div", {

        src: null,
        crossOrigin: null,
        alt: null,
        style: this.props.style,
        className: this.props.className
    }, l.default.createElement("img", {

    crossOrigin: a,
    ref: function(t) {

        e.img = t
    },
src: n,
alt: void 0   == =  r ? "picture" : r,
style: {

    opacity: 0
}
}))
}
}]),
t
}(i.Component);
p.propTypes = {

    style: u.default.object,
    className: u.default.string,
    crossOrigin: u.default.string,
    src: u.default.string,
    alt: u.default.string,
    aspectRatio: u.default.number,
    dragMode: u.default.oneOf(["crop", "move", "none"]),
    data: u.default.shape({

        x: u.default.number,
        y: u.default.number,
        width: u.default.number,
        height: u.default.number,
        rotate: u.default.number,
        scaleX: u.default.number,
        scaleY: u.default.number
    }),
scaleX: u.default.number,
scaleY: u.default.number,
enable: u.default.bool,
cropBoxData: u.default.shape({

    left: u.default.number,
    top: u.default.number,
    width: u.default.number,
    height: u.default.number
}),
canvasData: u.default.shape({

    left: u.default.number,
    top: u.default.number,
    width: u.default.number,
    height: u.default.number
}),
zoomTo: u.default.number,
moveTo: u.default.arrayOf(u.default.number),
rotateTo: u.default.number,
viewMode: u.default.oneOf([0, 1, 2, 3]),
preview: u.default.string,
responsive: u.default.bool,
restore: u.default.bool,
checkCrossOrigin: u.default.bool,
checkOrientation: u.default.bool,
modal: u.default.bool,
guides: u.default.bool,
center: u.default.bool,
highlight: u.default.bool,
background: u.default.bool,
autoCrop: u.default.bool,
autoCropArea: u.default.number,
movable: u.default.bool,
rotatable: u.default.bool,
scalable: u.default.bool,
zoomable: u.default.bool,
zoomOnTouch: u.default.bool,
zoomOnWheel: u.default.bool,
wheelZoomRation: u.default.number,
cropBoxMovable: u.default.bool,
cropBoxResizable: u.default.bool,
toggleDragModeOnDblclick: u.default.bool,
minContainerWidth: u.default.number,
minContainerHeight: u.default.number,
minCanvasWidth: u.default.number,
minCanvasHeight: u.default.number,
minCropBoxWidth: u.default.number,
minCropBoxHeight: u.default.number,
ready: u.default.func,
cropstart: u.default.func,
cropmove: u.default.func,
cropend: u.default.func,
crop: u.default.func,
zoom: u.default.func
},
p.defaultProps = {

    src: null,
    dragMode: "crop",
    data: null,
    scaleX: 1,
    scaleY: 1,
    enable: !0,
    zoomTo: 1,
    rotateTo: 0
},
t.default = p
}
